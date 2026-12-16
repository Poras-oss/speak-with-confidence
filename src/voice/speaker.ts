// Speech output for the voice engine.
//
// Two engines sit behind one interface:
//  - "kokoro": a neural voice that runs on the user's GPU (WebGPU), so it costs nothing per minute.
//  - "browser": the built-in speechSynthesis voice, used while Kokoro loads and on devices without WebGPU.
//
// A paid cloud voice can be added later as a third engine without touching callers.
import type { KokoroRequest, KokoroResponse } from "./kokoro.worker";

export type SpeakerEngine = "kokoro" | "browser" | "silent";

export interface SpeakerEvents {
  /** Show replies as text only. Each sentence is reported as started at once, with no audio. */
  silent?: boolean;
  /** A sentence has started playing. */
  onSentenceStart?: (text: string) => void;
  /** Everything queued has finished playing. */
  onIdle?: () => void;
  /** The active engine changed (for example Kokoro finished loading). */
  onEngineChange?: (engine: SpeakerEngine) => void;
}

export interface Speaker {
  readonly engine: SpeakerEngine;
  enqueue(text: string): void;
  /** Stop speaking immediately and drop anything queued. */
  stop(): void;
  /**
   * Keep preparing queued speech but do not play it yet. Used to get a reply
   * ready while we wait to confirm the user has finished talking.
   */
  hold(): void;
  /** Start playing whatever was prepared during hold(). */
  release(): void;
  dispose(): void;
}

const KOKORO_VOICE = "af_heart";
const KOKORO_DTYPE = "fp32" as const;

interface Engine {
  enqueue(text: string): void;
  stop(): void;
  setHeld(held: boolean): void;
  dispose(): void;
  busy(): boolean;
}

function createBrowserEngine(events: SpeakerEvents): Engine {
  const synth =
    typeof window !== "undefined" && !events.silent ? window.speechSynthesis : undefined;
  let pending = 0;
  let epoch = 0;
  let held = false;
  let heldTexts: string[] = [];

  return {
    setHeld(next) {
      held = next;
      if (!held) {
        const texts = heldTexts;
        heldTexts = [];
        texts.forEach((t) => this.enqueue(t));
      }
    },
    enqueue(text) {
      if (held) {
        heldTexts.push(text);
        return;
      }
      if (!synth) {
        // No speech output available: report the text as "spoken" so the conversation continues.
        events.onSentenceStart?.(text);
        if (pending === 0) queueMicrotask(() => events.onIdle?.());
        return;
      }
      const mine = epoch;
      pending++;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.02;
      utterance.onstart = () => {
        if (mine === epoch) events.onSentenceStart?.(text);
      };
      const done = () => {
        if (mine !== epoch) return;
        pending = Math.max(0, pending - 1);
        if (pending === 0) events.onIdle?.();
      };
      utterance.onend = done;
      utterance.onerror = done;
      synth.speak(utterance);
    },
    stop() {
      epoch++;
      pending = 0;
      heldTexts = [];
      synth?.cancel();
    },
    dispose() {
      this.stop();
    },
    busy: () => pending > 0 || heldTexts.length > 0,
  };
}

interface KokoroEngine extends Engine {
  ready(): boolean;
}

function createKokoroEngine(
  events: SpeakerEvents,
  onReady: () => void,
  onFailed: (message: string) => void,
): KokoroEngine {
  const worker = new Worker(new URL("./kokoro.worker.ts", import.meta.url), { type: "module" });
  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const send = (msg: KokoroRequest) => worker.postMessage(msg);

  let isReady = false;
  let nextId = 1;
  // Sentences waiting for audio or playback, in speaking order.
  let queue: { id: number; text: string; buffer?: AudioBuffer; failed?: boolean }[] = [];
  let playing: AudioBufferSourceNode | null = null;
  let held = false;

  const pump = () => {
    if (playing || held) return;
    while (queue.length > 0 && queue[0].failed) queue.shift();
    const head = queue[0];
    if (!head) {
      events.onIdle?.();
      return;
    }
    if (!head.buffer) return; // Still generating.
    queue.shift();
    const source = audioCtx.createBufferSource();
    source.buffer = head.buffer;
    source.connect(audioCtx.destination);
    playing = source;
    source.onended = () => {
      if (playing !== source) return; // Stopped manually.
      playing = null;
      pump();
    };
    events.onSentenceStart?.(head.text);
    audioCtx.resume().catch(() => {});
    source.start();
  };

  worker.onmessage = (event: MessageEvent<KokoroResponse>) => {
    const msg = event.data;
    if (msg.type === "ready") {
      isReady = true;
      onReady();
    } else if (msg.type === "load-error") {
      onFailed(msg.message);
    } else if (msg.type === "audio") {
      const item = queue.find((q) => q.id === msg.id);
      if (!item) return; // Dropped by stop().
      const buffer = audioCtx.createBuffer(1, msg.samples.length, msg.sampleRate);
      buffer.getChannelData(0).set(msg.samples);
      item.buffer = buffer;
      pump();
    } else if (msg.type === "speak-error") {
      const item = queue.find((q) => q.id === msg.id);
      if (item) {
        // Skip the audio but still report the sentence so the transcript stays complete.
        events.onSentenceStart?.(item.text);
        item.failed = true;
        pump();
      }
    }
  };
  worker.onerror = (e) => onFailed(e.message || "Voice worker crashed");
  send({ type: "load", dtype: KOKORO_DTYPE, device: "webgpu", voice: KOKORO_VOICE });

  return {
    ready: () => isReady,
    setHeld(next) {
      held = next;
      if (!held && queue.length > 0) pump();
    },
    enqueue(text) {
      const id = nextId++;
      queue.push({ id, text });
      send({ type: "speak", id, text, voice: KOKORO_VOICE });
    },
    stop() {
      queue = [];
      // Tell the worker not to waste time generating sentences nobody will hear.
      send({ type: "cancel", upTo: nextId - 1 });
      const current = playing;
      playing = null;
      try {
        current?.stop();
      } catch {
        // Already stopped.
      }
    },
    dispose() {
      this.stop();
      worker.terminate();
      audioCtx.close().catch(() => {});
    },
    busy: () => playing !== null || queue.length > 0,
  };
}

/**
 * Creates the speech output. Must be called from a user gesture (a click) so the
 * browser allows audio playback.
 */
export function createSpeaker(events: SpeakerEvents): Speaker {
  const browser = createBrowserEngine(events);
  let kokoro: KokoroEngine | null = null;
  let active: Engine = browser;
  let engineName: SpeakerEngine = window.speechSynthesis && !events.silent ? "browser" : "silent";

  const hasWebGPU = !events.silent && typeof navigator !== "undefined" && "gpu" in navigator;
  if (hasWebGPU) {
    try {
      kokoro = createKokoroEngine(
        events,
        () => {
          // Switch only between utterances so sentences never play out of order.
          if (!active.busy()) switchToKokoro();
        },
        (message) => {
          console.warn("[voice] Kokoro unavailable, staying on browser voice:", message);
          kokoro?.dispose();
          kokoro = null;
        },
      );
    } catch (e) {
      console.warn("[voice] Could not start Kokoro worker:", e);
      kokoro = null;
    }
  }

  function switchToKokoro() {
    if (!kokoro || active === kokoro) return;
    active = kokoro;
    engineName = "kokoro";
    events.onEngineChange?.("kokoro");
  }

  return {
    get engine() {
      return engineName;
    },
    enqueue(text) {
      const clean = text.trim();
      if (!clean) return;
      if (kokoro?.ready() && active !== kokoro && !active.busy()) switchToKokoro();
      active.enqueue(clean);
    },
    stop() {
      browser.stop();
      kokoro?.stop();
    },
    hold() {
      browser.setHeld(true);
      kokoro?.setHeld(true);
    },
    release() {
      browser.setHeld(false);
      kokoro?.setHeld(false);
    },
    dispose() {
      browser.dispose();
      kokoro?.dispose();
      kokoro = null;
    },
  };
}

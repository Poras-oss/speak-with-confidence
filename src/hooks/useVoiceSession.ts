// Hands-free, two-way voice conversation.
//
// Pipeline (all cheap or free per minute):
//   mic -> Silero VAD in the browser (turn detection, interruption)
//       -> Groq Whisper per utterance (speech-to-text)
//       -> streamed LLM reply, split into sentences
//       -> speech output (Kokoro on-device, browser voice as fallback)
//
// The hook owns turn-taking. Callers supply the system prompt and a function that
// streams the reply, so interview, conversation and drill modes can all share it.
import { useCallback, useEffect, useRef, useState } from "react";
import { MicVAD } from "@ricky0123/vad-web";
import { groqTranscribe } from "@/server/groq.functions";
import { float32ToWavBase64 } from "./useGroqSTT";
import { createSpeaker, type Speaker, type SpeakerEngine } from "@/voice/speaker";

export interface VoiceMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export type VoicePhase = "idle" | "listening" | "thinking" | "speaking";

export interface VoiceSessionOptions {
  /** Streams the assistant's reply for the given history. */
  streamReply: (history: VoiceMessage[], signal: AbortSignal) => AsyncIterable<string>;
  /** Spoken when the reply stream fails, so the conversation never dead-ends. */
  fallbackReply?: (history: VoiceMessage[]) => string;
  /** Optional user-supplied Groq key for transcription. */
  sttApiKey?: string;
  /** Silence after the user stops talking before their turn is considered finished. */
  endSilenceMs?: number;
  /** Let the user cut the assistant off by talking over it. */
  bargeIn?: boolean;
}

export interface VoiceSession {
  phase: VoicePhase;
  /** Completed turns, excluding the system prompt. */
  messages: VoiceMessage[];
  /** What the user has said so far in the current turn. */
  userDraft: string;
  /** What the assistant has said aloud so far in the current reply. */
  assistantDraft: string;
  userSpeaking: boolean;
  level: number;
  error: string | null;
  voiceEngine: SpeakerEngine;
  /** Begin the session. Call from a click so the browser allows mic and audio. */
  start: (systemPrompt: string) => Promise<boolean>;
  /** End the user's turn now instead of waiting for silence. */
  finishTurn: () => void;
  /** Stop everything and return the full conversation (without the system prompt). */
  stop: () => VoiceMessage[];
}

const MIN_SEGMENT_SAMPLES = 16000 * 0.4;
// The VAD reports the end of speech VAD_REDEMPTION_MS after the user goes quiet;
// the turn then ends DEFAULT_END_SILENCE_MS after that report. Together that is
// about 1.8 s of real silence, enough to think mid-answer without being cut off.
const VAD_REDEMPTION_MS = 600;
const DEFAULT_END_SILENCE_MS = 1200;
const FIRST_CHUNK_MAX = 90;
const FIRST_CHUNK_MIN = 18;
const CLAUSE_BREAK = /[,;:](?=\s)/;

/** Adds a user turn the same way pushMessage does, without touching state. */
function appendUserTurn(history: VoiceMessage[], text: string): VoiceMessage[] {
  const last = history[history.length - 1];
  if (last && last.role === "user") {
    return [...history.slice(0, -1), { role: "user", content: `${last.content} ${text}` }];
  }
  return [...history, { role: "user", content: text }];
}
const SENTENCE_END = /([.!?]+["')\]]?)(\s+|$)/;

function micErrorMessage(err: any): string {
  if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError") {
    return "Microphone access was blocked. Allow it in your browser to begin.";
  }
  if (err?.name === "NotFoundError" || err?.name === "DevicesNotFoundError") {
    return "No microphone found. Please connect a microphone and try again.";
  }
  if (err?.name === "NotReadableError" || err?.name === "TrackStartError") {
    return "Microphone is already in use by another application or cannot be accessed.";
  }
  return "Microphone error: " + (err?.message || err?.name || "unknown error");
}

export function useVoiceSession(options: VoiceSessionOptions): VoiceSession {
  const optionsRef = useRef(options);
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const [phase, setPhaseState] = useState<VoicePhase>("idle");
  const [messages, setMessages] = useState<VoiceMessage[]>([]);
  const [userDraft, setUserDraft] = useState("");
  const [assistantDraft, setAssistantDraft] = useState("");
  const [userSpeaking, setUserSpeaking] = useState(false);
  const [level, setLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [voiceEngine, setVoiceEngine] = useState<SpeakerEngine>("browser");

  const phaseRef = useRef<VoicePhase>("idle");
  const historyRef = useRef<VoiceMessage[]>([]);

  // Current user turn.
  const segmentsRef = useRef<string[]>([]);
  const pendingSttRef = useRef(0);
  const speechActiveRef = useRef(false);
  const lastSpeechEndRef = useRef(0);
  const endTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const forceCommitRef = useRef(false);
  // The user text a reply is currently being prepared for, if any.
  const speculativeTextRef = useRef<string | null>(null);

  // Current assistant reply.
  const abortRef = useRef<AbortController | null>(null);
  const replyIdRef = useRef(0);
  const spokenRef = useRef("");
  const streamDoneRef = useRef(true);
  const speakerIdleRef = useRef(true);

  // Devices.
  const speakerRef = useRef<Speaker | null>(null);
  const vadRef = useRef<MicVAD | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const setPhase = useCallback((next: VoicePhase) => {
    phaseRef.current = next;
    setPhaseState(next);
  }, []);

  const publishHistory = useCallback(() => {
    setMessages(historyRef.current.filter((m) => m.role !== "system"));
  }, []);

  const pushMessage = useCallback(
    (role: "user" | "assistant", content: string) => {
      const text = content.trim();
      if (!text) return;
      const history = historyRef.current;
      const last = history[history.length - 1];
      // Merge consecutive turns from the same speaker (happens when the user keeps
      // talking after a pause that was read as the end of their turn).
      if (last && last.role === role) {
        historyRef.current = [
          ...history.slice(0, -1),
          { role, content: `${last.content} ${text}` },
        ];
      } else {
        historyRef.current = [...history, { role, content: text }];
      }
      publishHistory();
    },
    [publishHistory],
  );

  const clearEndTimer = () => {
    if (endTimerRef.current) clearTimeout(endTimerRef.current);
    endTimerRef.current = null;
  };

  /** Called when the reply has been fully generated and fully spoken. */
  const finishReplyIfDone = useCallback(() => {
    if (phaseRef.current !== "thinking" && phaseRef.current !== "speaking") return;
    if (!streamDoneRef.current || !speakerIdleRef.current) return;
    pushMessage("assistant", spokenRef.current);
    spokenRef.current = "";
    setAssistantDraft("");
    setPhase("listening");
  }, [pushMessage, setPhase]);

  /**
   * Generate and speak a reply to `history`.
   *
   * With `speculative`, the reply is prepared (text and audio) but not played and
   * the phase stays "listening". This runs during the pause in which we wait to
   * confirm the user has finished, so the reply is ready the moment they have.
   */
  const runAssistant = useCallback(
    async (history: VoiceMessage[], speculative: boolean) => {
      const replyId = ++replyIdRef.current;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      spokenRef.current = "";
      streamDoneRef.current = false;
      speakerIdleRef.current = true;
      setAssistantDraft("");
      if (speculative) speakerRef.current?.hold();
      else setPhase("thinking");

      let spokeAny = false;
      const speak = (text: string) => {
        let clean = text.replace(/[*_#`]/g, "").trim();
        if (!clean) return;
        const enqueue = (part: string) => {
          speakerIdleRef.current = false;
          speakerRef.current?.enqueue(part);
        };
        // Split a long opening sentence at its first clause so audio starts sooner.
        if (!spokeAny && clean.length > FIRST_CHUNK_MAX) {
          const cut = clean.slice(0, FIRST_CHUNK_MAX).search(CLAUSE_BREAK);
          if (cut >= FIRST_CHUNK_MIN) {
            enqueue(clean.slice(0, cut + 1));
            clean = clean.slice(cut + 1).trim();
          }
        }
        spokeAny = true;
        if (clean) enqueue(clean);
      };

      let buffer = "";
      try {
        for await (const chunk of optionsRef.current.streamReply(history, controller.signal)) {
          if (replyId !== replyIdRef.current) return;
          buffer += chunk;
          // Speak each sentence as soon as it is complete.
          let match = SENTENCE_END.exec(buffer);
          while (match) {
            const end = match.index + match[1].length;
            speak(buffer.slice(0, end));
            buffer = buffer.slice(end + match[2].length);
            match = SENTENCE_END.exec(buffer);
          }
        }
        if (replyId !== replyIdRef.current) return;
        if (buffer.trim()) speak(buffer);
        if (!spokeAny) throw new Error("Empty reply");
      } catch (e: any) {
        if (replyId !== replyIdRef.current || controller.signal.aborted) return;
        console.error("[voice] Reply failed:", e?.message || e);
        if (!spokeAny) {
          speak(
            optionsRef.current.fallbackReply?.(history) ||
              "Sorry, I missed that. Could you say it again?",
          );
        }
      }
      if (replyId !== replyIdRef.current) return;
      streamDoneRef.current = true;
      finishReplyIfDone();
    },
    [finishReplyIfDone, setPhase],
  );

  /** Throw away a reply that was being prepared, because the user kept talking. */
  const cancelSpeculation = useCallback(() => {
    if (speculativeTextRef.current === null) return;
    speculativeTextRef.current = null;
    replyIdRef.current++;
    abortRef.current?.abort();
    abortRef.current = null;
    speakerRef.current?.stop();
    speakerRef.current?.release();
    streamDoneRef.current = true;
    speakerIdleRef.current = true;
    spokenRef.current = "";
  }, []);

  /** The user talked over the assistant: stop it and keep only what was actually said. */
  const interrupt = useCallback(() => {
    replyIdRef.current++;
    abortRef.current?.abort();
    abortRef.current = null;
    speakerRef.current?.stop();
    speakerRef.current?.release();
    streamDoneRef.current = true;
    speakerIdleRef.current = true;
    if (spokenRef.current.trim()) pushMessage("assistant", spokenRef.current);
    spokenRef.current = "";
    setAssistantDraft("");
    setPhase("listening");
  }, [pushMessage, setPhase]);

  const commitTurn = useCallback(() => {
    clearEndTimer();
    forceCommitRef.current = false;
    if (phaseRef.current !== "listening") return;
    const text = segmentsRef.current.join(" ").trim();
    if (!text) return;
    segmentsRef.current = [];
    setUserDraft("");
    pushMessage("user", text);

    if (speculativeTextRef.current === text) {
      // The reply to exactly this answer is already being prepared: play it.
      speculativeTextRef.current = null;
      setPhase("thinking");
      speakerRef.current?.release();
      finishReplyIfDone();
      return;
    }
    cancelSpeculation();
    void runAssistant(historyRef.current, false);
  }, [cancelSpeculation, finishReplyIfDone, pushMessage, runAssistant, setPhase]);

  /** Decide whether the user's turn is over, based on silence and pending transcription. */
  const scheduleTurnEnd = useCallback(() => {
    clearEndTimer();
    if (phaseRef.current !== "listening") return;
    if (speechActiveRef.current || pendingSttRef.current > 0) return;
    if (segmentsRef.current.length === 0) {
      forceCommitRef.current = false;
      return;
    }
    if (forceCommitRef.current) {
      commitTurn();
      return;
    }
    const silenceMs = optionsRef.current.endSilenceMs ?? DEFAULT_END_SILENCE_MS;
    const elapsed = Date.now() - lastSpeechEndRef.current;
    endTimerRef.current = setTimeout(commitTurn, Math.max(0, silenceMs - elapsed));

    // Use the wait to get the reply ready.
    const text = segmentsRef.current.join(" ").trim();
    if (speculativeTextRef.current !== text) {
      cancelSpeculation();
      speculativeTextRef.current = text;
      void runAssistant(appendUserTurn(historyRef.current, text), true);
    }
  }, [cancelSpeculation, commitTurn, runAssistant]);

  const transcribeSegment = useCallback(
    async (audio: Float32Array) => {
      if (audio.length < MIN_SEGMENT_SAMPLES) return;
      pendingSttRef.current++;
      try {
        const out = await groqTranscribe({
          data: {
            audioBase64: float32ToWavBase64(audio),
            apiKeyOverride: optionsRef.current.sttApiKey || undefined,
          },
        });
        if (phaseRef.current === "idle") return;
        if (!out.ok) {
          console.error("[voice] Transcription failed:", out.error);
          setError("Couldn't transcribe that. Please say it again.");
          return;
        }
        const text = (out.text || "").trim();
        if (text) {
          setError(null);
          segmentsRef.current.push(text);
          setUserDraft(segmentsRef.current.join(" "));
        }
      } catch (e: any) {
        console.error("[voice] Transcription error:", e?.message || e);
        setError("Couldn't transcribe that. Please say it again.");
      } finally {
        pendingSttRef.current = Math.max(0, pendingSttRef.current - 1);
        scheduleTurnEnd();
      }
    },
    [scheduleTurnEnd],
  );

  const tickLevel = useCallback(() => {
    const analyser = analyserRef.current;
    if (!analyser) return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteTimeDomainData(data);
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
      const v = (data[i] - 128) / 128;
      sum += v * v;
    }
    setLevel(Math.min(1, Math.sqrt(sum / data.length) * 3));
    rafRef.current = requestAnimationFrame(tickLevel);
  }, []);

  const teardown = useCallback(() => {
    replyIdRef.current++;
    clearEndTimer();
    abortRef.current?.abort();
    abortRef.current = null;
    speakerRef.current?.dispose();
    speakerRef.current = null;
    try {
      vadRef.current?.pause();
      vadRef.current?.destroy();
    } catch {
      // Already destroyed.
    }
    vadRef.current = null;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    analyserRef.current = null;
    speechActiveRef.current = false;
    pendingSttRef.current = 0;
    speculativeTextRef.current = null;
    phaseRef.current = "idle";
  }, []);

  const start = useCallback(
    async (systemPrompt: string) => {
      if (phaseRef.current !== "idle") return false;
      setError(null);
      historyRef.current = [{ role: "system", content: systemPrompt }];
      segmentsRef.current = [];
      forceCommitRef.current = false;
      speculativeTextRef.current = null;
      setMessages([]);
      setUserDraft("");
      setAssistantDraft("");

      // Create the speaker first, while we are still inside the user's click.
      const speaker = createSpeaker({
        onSentenceStart: (text) => {
          if (phaseRef.current !== "thinking" && phaseRef.current !== "speaking") return;
          spokenRef.current = spokenRef.current ? `${spokenRef.current} ${text}` : text;
          setAssistantDraft(spokenRef.current);
          setPhase("speaking");
        },
        onIdle: () => {
          speakerIdleRef.current = true;
          finishReplyIfDone();
        },
        onEngineChange: setVoiceEngine,
      });
      speakerRef.current = speaker;
      setVoiceEngine(speaker.engine);

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: true,
            autoGainControl: true,
            noiseSuppression: true,
          },
        });
      } catch (err) {
        setError(micErrorMessage(err));
        teardown();
        return false;
      }
      streamRef.current = stream;

      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(analyser);
      analyserRef.current = analyser;
      rafRef.current = requestAnimationFrame(tickLevel);

      try {
        const vad = await MicVAD.new({
          getStream: async () => stream,
          // The session owns the mic stream; the VAD must not stop or reopen it.
          pauseStream: async () => {},
          resumeStream: async () => stream,
          model: "legacy",
          redemptionMs: VAD_REDEMPTION_MS,
          // Less sensitive than the default so the assistant's own voice and room
          // noise are less likely to count as the user speaking.
          positiveSpeechThreshold: 0.5,
          negativeSpeechThreshold: 0.35,
          baseAssetPath: "/",
          onnxWASMBasePath: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.25.1/dist/",
          onSpeechStart: () => {
            speechActiveRef.current = true;
            setUserSpeaking(true);
            clearEndTimer();
          },
          onSpeechRealStart: () => {
            // The user is still talking, so any reply prepared so far is stale.
            cancelSpeculation();
            const busy = phaseRef.current === "thinking" || phaseRef.current === "speaking";
            if (busy && (optionsRef.current.bargeIn ?? true)) interrupt();
          },
          onVADMisfire: () => {
            speechActiveRef.current = false;
            setUserSpeaking(false);
            scheduleTurnEnd();
          },
          onSpeechEnd: (audio: Float32Array) => {
            speechActiveRef.current = false;
            setUserSpeaking(false);
            lastSpeechEndRef.current = Date.now();
            // Ignore the assistant's own voice leaking into the mic when interruption is off.
            if (phaseRef.current !== "listening") return;
            void transcribeSegment(audio);
          },
        });
        vad.start();
        vadRef.current = vad;
      } catch (e: any) {
        setError("Voice detection failed to start: " + (e?.message || "unknown error"));
        teardown();
        return false;
      }

      // The assistant opens the conversation.
      void runAssistant(historyRef.current, false);
      return true;
    },
    [
      cancelSpeculation,
      finishReplyIfDone,
      interrupt,
      runAssistant,
      scheduleTurnEnd,
      setPhase,
      teardown,
      tickLevel,
      transcribeSegment,
    ],
  );

  const finishTurn = useCallback(() => {
    if (phaseRef.current !== "listening") return;
    forceCommitRef.current = true;
    scheduleTurnEnd();
  }, [scheduleTurnEnd]);

  const stop = useCallback(() => {
    // Keep whatever was said in the turn that was in progress.
    if (spokenRef.current.trim()) pushMessage("assistant", spokenRef.current);
    const draft = segmentsRef.current.join(" ").trim();
    if (draft) pushMessage("user", draft);
    spokenRef.current = "";
    segmentsRef.current = [];
    teardown();
    setPhaseState("idle");
    setUserSpeaking(false);
    setUserDraft("");
    setAssistantDraft("");
    setLevel(0);
    return historyRef.current.filter((m) => m.role !== "system");
  }, [pushMessage, teardown]);

  useEffect(() => () => teardown(), [teardown]);

  return {
    phase,
    messages,
    userDraft,
    assistantDraft,
    userSpeaking,
    level,
    error,
    voiceEngine,
    start,
    finishTurn,
    stop,
  };
}

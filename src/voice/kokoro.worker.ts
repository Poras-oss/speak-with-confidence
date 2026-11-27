/// <reference lib="webworker" />
// Runs the Kokoro speech model off the main thread so the UI and the mic stay responsive.
import { KokoroTTS } from "kokoro-js";

const MODEL_ID = "onnx-community/Kokoro-82M-v1.0-ONNX";

export type KokoroDtype = "fp32" | "fp16" | "q8" | "q4" | "q4f16";
export type KokoroDevice = "webgpu" | "wasm";

export type KokoroRequest =
  | { type: "load"; dtype: KokoroDtype; device: KokoroDevice; voice: string }
  | { type: "speak"; id: number; text: string; voice: string }
  /** Skip any queued sentences with an id at or below `upTo`. */
  | { type: "cancel"; upTo: number };

export type KokoroResponse =
  | { type: "ready" }
  | { type: "load-error"; message: string }
  | { type: "audio"; id: number; samples: Float32Array; sampleRate: number }
  | { type: "speak-error"; id: number; message: string };

const ctx = self as unknown as DedicatedWorkerGlobalScope;
let tts: KokoroTTS | null = null;
// Generation requests are chained so the model never runs two inferences at once.
let chain: Promise<void> = Promise.resolve();

// --- Model file cache -------------------------------------------------------
// The model weights are about 300 MB. Chromium rejects Cache API entries that
// large, so the library re-downloaded them on every visit. Weight files are
// stored in the origin private file system instead and served from there.
const WEIGHTS_FILE = /\/onnx\/[^/]+\.onnx$/;
const nativeFetch = ctx.fetch.bind(ctx);

async function weightsDir(): Promise<FileSystemDirectoryHandle | null> {
  try {
    const root = await navigator.storage.getDirectory();
    return await root.getDirectoryHandle("voice-models", { create: true });
  } catch {
    return null; // Storage unavailable (private browsing, older browser).
  }
}

ctx.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  let pathname = "";
  try {
    pathname = new URL(url, ctx.location.href).pathname;
  } catch {
    return nativeFetch(input, init);
  }
  if (!WEIGHTS_FILE.test(pathname)) return nativeFetch(input, init);

  const dir = await weightsDir();
  if (!dir) return nativeFetch(input, init);
  const name = pathname.replace(/[^a-zA-Z0-9.]+/g, "_");

  try {
    const file = await (await dir.getFileHandle(name)).getFile();
    if (file.size > 0) {
      return new Response(file, {
        status: 200,
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Length": String(file.size),
        },
      });
    }
  } catch {
    // Not stored yet.
  }

  const res = await nativeFetch(input, init);
  if (!res.ok || !res.body) return res;
  const [forCaller, forDisk] = res.body.tee();
  void (async () => {
    try {
      const handle = await dir.getFileHandle(name, { create: true });
      // createWritable() only replaces the file on close, so an interrupted
      // download never leaves a truncated model behind.
      const writable = await handle.createWritable();
      await forDisk.pipeTo(writable);
    } catch (e) {
      console.warn("[voice] Could not store the voice model for next time:", e);
      await dir.removeEntry(name).catch(() => {});
    }
  })();
  return new Response(forCaller, { status: res.status, headers: res.headers });
};

let cancelledUpTo = 0;

const post = (msg: KokoroResponse, transfer: Transferable[] = []) => ctx.postMessage(msg, transfer);

ctx.onmessage = (event: MessageEvent<KokoroRequest>) => {
  const msg = event.data;
  if (msg.type === "load") {
    chain = chain.then(async () => {
      try {
        tts = await KokoroTTS.from_pretrained(MODEL_ID, { dtype: msg.dtype, device: msg.device });
        // The first inference compiles GPU shaders and is several times slower than
        // the rest, so pay that cost now instead of on the first spoken sentence.
        await tts.generate("Hello.", { voice: msg.voice as any });
        post({ type: "ready" });
      } catch (e: any) {
        post({ type: "load-error", message: e?.message || "Failed to load voice model" });
      }
    });
    return;
  }
  if (msg.type === "cancel") {
    cancelledUpTo = Math.max(cancelledUpTo, msg.upTo);
    return;
  }
  if (msg.type === "speak") {
    chain = chain.then(async () => {
      if (msg.id <= cancelledUpTo) return;
      if (!tts) {
        post({ type: "speak-error", id: msg.id, message: "Voice model not loaded" });
        return;
      }
      try {
        const audio = await tts.generate(msg.text, { voice: msg.voice as any });
        const samples = new Float32Array(audio.audio);
        post({ type: "audio", id: msg.id, samples, sampleRate: audio.sampling_rate }, [
          samples.buffer,
        ]);
      } catch (e: any) {
        post({
          type: "speak-error",
          id: msg.id,
          message: e?.message || "Speech generation failed",
        });
      }
    });
  }
};

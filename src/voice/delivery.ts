// Delivery signals measured from the recording itself: when the speaker was
// actually making sound, and where they paused. Nothing here calls a model.

/** A stretch of continuous sound, in milliseconds. */
export interface VoicedSpan {
  start: number;
  end: number;
}

const FRAME_MS = 20;
/** Dips shorter than this are consonants and breaths, not pauses. */
const BRIDGE_MS = 160;
/** Sounds shorter than this are clicks and bumps, not speech. */
const MIN_SPAN_MS = 80;
/** The shortest silence counted as a pause. */
export const MIN_PAUSE_MS = 300;
/** A pause this long reads as hesitation rather than phrasing. */
export const HESITATION_MS = 1500;

function percentile(sorted: number[], p: number) {
  return sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor(p * (sorted.length - 1))))];
}

/**
 * Finds where there is speech in a mono recording, from frame loudness.
 * The threshold is relative to this recording's own loud and quiet parts, so it
 * works across microphones and gain settings.
 */
export function findVoicedSpans(audio: Float32Array, sampleRate = 16000): VoicedSpan[] {
  const frame = Math.round((sampleRate * FRAME_MS) / 1000);
  const count = Math.floor(audio.length / frame);
  if (count === 0) return [];

  const db = new Array<number>(count);
  for (let f = 0; f < count; f++) {
    let sum = 0;
    const base = f * frame;
    for (let i = 0; i < frame; i++) sum += audio[base + i] * audio[base + i];
    db[f] = 10 * Math.log10(sum / frame + 1e-10);
  }
  const sorted = [...db].sort((a, b) => a - b);
  const peak = percentile(sorted, 0.95);
  const floor = percentile(sorted, 0.1);
  // Nothing in this recording rises above background.
  if (peak < -55) return [];
  const threshold = Math.max(peak - 22, floor + 6, -58);

  const spans: VoicedSpan[] = [];
  let open = -1;
  for (let f = 0; f <= count; f++) {
    const voiced = f < count && db[f] > threshold;
    if (voiced && open < 0) open = f;
    if (!voiced && open >= 0) {
      spans.push({ start: open * FRAME_MS, end: f * FRAME_MS });
      open = -1;
    }
  }
  return mergeSpans(spans, BRIDGE_MS).filter((s) => s.end - s.start >= MIN_SPAN_MS);
}

/** Sorts spans and joins any that overlap or sit closer than `bridgeMs`. */
export function mergeSpans(spans: VoicedSpan[], bridgeMs = 0): VoicedSpan[] {
  const sorted = [...spans].sort((a, b) => a.start - b.start);
  const out: VoicedSpan[] = [];
  for (const span of sorted) {
    const last = out[out.length - 1];
    if (last && span.start - last.end < bridgeMs) last.end = Math.max(last.end, span.end);
    else out.push({ ...span });
  }
  return out;
}

export interface TurnDelivery {
  /** When the first and last sound of the turn happened. */
  startedAt: number;
  endedAt: number;
  /** Time spent talking: sound plus the short pauses of normal phrasing. */
  talkMs: number;
  /** Every pause of at least MIN_PAUSE_MS, in order. */
  pauses: number[];
}

/** Summarises one turn from its voiced spans, given on a shared clock. */
export function summarizeDelivery(spans: VoicedSpan[]): TurnDelivery | null {
  const merged = mergeSpans(spans, MIN_PAUSE_MS);
  if (merged.length === 0) return null;
  const pauses: number[] = [];
  for (let i = 1; i < merged.length; i++) {
    pauses.push(Math.round(merged[i].start - merged[i - 1].end));
  }
  const startedAt = merged[0].start;
  const endedAt = merged[merged.length - 1].end;
  return { startedAt, endedAt, talkMs: talkTime(endedAt - startedAt, pauses), pauses };
}

/** Elapsed time minus hesitation pauses, so stalling does not read as slow speech. */
export function talkTime(elapsedMs: number, pauses: number[]) {
  const stalled = pauses.filter((p) => p >= HESITATION_MS).reduce((sum, p) => sum + p, 0);
  return Math.max(0, Math.round(elapsedMs - stalled));
}

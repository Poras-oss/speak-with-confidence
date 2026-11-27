// Speaking metrics computed in code from turn timing. Nothing here calls a model,
// so these numbers are free to produce and are the same every time.
import { countFillers } from "./fillerWords";
import type { VoiceMessage } from "@/hooks/useVoiceSession";

/** One spoken turn in a form that is safe to store (no audio). */
export interface TurnRecord {
  role: "user" | "assistant";
  content: string;
  speechMs?: number;
  longestPauseMs?: number;
  responseDelayMs?: number;
}

export interface AnswerMetric {
  words: number;
  /** Words per minute while talking. Null when timing is unavailable or the answer is too short. */
  wpm: number | null;
  fillers: number;
  speechSec: number;
  longestPauseSec: number;
}

export interface SessionMetrics {
  /** One entry per user turn, in order. */
  answers: AnswerMetric[];
  totalWords: number;
  avgWpm: number | null;
  fillers: number;
  fillersPerMin: number | null;
  longestPauseSec: number;
  avgAnswerSec: number | null;
  longestAnswerSec: number;
  /** Share of all words spoken by the user, 0 to 1. */
  talkShare: number;
  /** Average wait between the user finishing and hearing the reply. */
  avgResponseDelaySec: number | null;
}

const round1 = (n: number) => Math.round(n * 10) / 10;
const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export function toTurnRecords(messages: VoiceMessage[]): TurnRecord[] {
  return messages
    .filter((m): m is VoiceMessage & { role: "user" | "assistant" } => m.role !== "system")
    .map((m) => ({
      role: m.role,
      content: m.content,
      speechMs: m.meta?.speechMs || undefined,
      longestPauseMs: m.meta?.longestPauseMs || undefined,
      responseDelayMs: m.meta?.responseDelayMs,
    }));
}

export function computeMetrics(turns: TurnRecord[]): SessionMetrics {
  const userTurns = turns.filter((t) => t.role === "user");
  const answers: AnswerMetric[] = userTurns.map((t) => {
    const words = wordCount(t.content);
    const speechSec = (t.speechMs ?? 0) / 1000;
    // Pace is meaningless for very short replies.
    const wpm = speechSec >= 5 && words >= 8 ? Math.round(words / (speechSec / 60)) : null;
    return {
      words,
      wpm,
      fillers: countFillers(t.content),
      speechSec: round1(speechSec),
      longestPauseSec: round1((t.longestPauseMs ?? 0) / 1000),
    };
  });

  const totalWords = answers.reduce((sum, a) => sum + a.words, 0);
  const otherWords = turns
    .filter((t) => t.role === "assistant")
    .reduce((sum, t) => sum + wordCount(t.content), 0);
  const timed = answers.filter((a) => a.speechSec > 0);
  const timedSec = timed.reduce((sum, a) => sum + a.speechSec, 0);
  const timedWords = timed.reduce((sum, a) => sum + a.words, 0);
  const fillers = answers.reduce((sum, a) => sum + a.fillers, 0);
  const delays = turns
    .map((t) => t.responseDelayMs)
    .filter((d): d is number => typeof d === "number" && d >= 0);

  return {
    answers,
    totalWords,
    avgWpm: timedSec >= 10 ? Math.round(timedWords / (timedSec / 60)) : null,
    fillers,
    fillersPerMin: timedSec >= 10 ? round1(fillers / (timedSec / 60)) : null,
    longestPauseSec: answers.reduce((max, a) => Math.max(max, a.longestPauseSec), 0),
    avgAnswerSec: timed.length ? round1(timedSec / timed.length) : null,
    longestAnswerSec: answers.reduce((max, a) => Math.max(max, a.speechSec), 0),
    talkShare: totalWords + otherWords > 0 ? totalWords / (totalWords + otherWords) : 0,
    avgResponseDelaySec: delays.length
      ? round1(delays.reduce((sum, d) => sum + d, 0) / delays.length / 1000)
      : null,
  };
}

/** Plain-text summary handed to the report model as measured fact. */
export function describeMetrics(m: SessionMetrics): string {
  const lines: string[] = [];
  if (m.avgWpm !== null) lines.push(`Average pace: ${m.avgWpm} words per minute.`);
  if (m.fillersPerMin !== null) {
    lines.push(`Filler words: ${m.fillers} in total, ${m.fillersPerMin} per minute of speech.`);
  } else if (m.fillers > 0) {
    lines.push(`Filler words: ${m.fillers} in total.`);
  }
  if (m.avgAnswerSec !== null) {
    lines.push(
      `Answers: ${m.answers.length}, averaging ${m.avgAnswerSec} seconds of speech; the longest was ${m.longestAnswerSec} seconds.`,
    );
  }
  if (m.longestPauseSec >= 2) lines.push(`Longest mid-answer pause: ${m.longestPauseSec} seconds.`);
  if (m.totalWords > 0)
    lines.push(`The speaker said ${Math.round(m.talkShare * 100)}% of all words.`);
  return lines.join("\n");
}

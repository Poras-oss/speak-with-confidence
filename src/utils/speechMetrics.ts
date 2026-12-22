// Speaking metrics computed in code from turn timing. Nothing here calls a model,
// so these numbers are free to produce and are the same every time.
import { countFillers } from "./fillerWords";
import { getPracticeLanguage } from "@/config/practiceLanguage";
import { tx } from "@/i18n";
import type { VoiceMessage } from "@/hooks/useVoiceSession";
import { HESITATION_MS } from "@/voice/delivery";

/** One spoken turn in a form that is safe to store (no audio). */
export interface TurnRecord {
  role: "user" | "assistant";
  content: string;
  speechMs?: number;
  longestPauseMs?: number;
  responseDelayMs?: number;
  /** Pauses of 0.3 s or more inside the turn, measured from the recording. */
  pauses?: number[];
  /** How long the speaker took to begin after the question ended. */
  startDelayMs?: number;
  /** How sure the speech recogniser was of the words, 0 to 1. */
  clarity?: number;
}

export interface AnswerMetric {
  words: number;
  /** Words per minute while talking. Null when timing is unavailable or the answer is too short. */
  wpm: number | null;
  fillers: number;
  speechSec: number;
  longestPauseSec: number;
  /** The fields below are absent on reports saved before they were measured. */
  /** Pauses of 1.5 s or more inside the answer. */
  hesitations?: number;
  startDelaySec?: number;
  clarity?: number;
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
  /** Delivery measured from the recording. Absent on reports saved before it existed. */
  delivery?: {
    /** Pauses of 1.5 s or more, across all answers. */
    hesitations: number;
    hesitationsPerMin: number | null;
    /** Share of answering time spent in those pauses, 0 to 1. */
    stalledShare: number | null;
    /** Average time taken to begin an answer. */
    avgStartDelaySec: number | null;
    /** Recogniser confidence across the session, 0 to 1. Null when not reported. */
    clarity: number | null;
    /** Answers the recogniser struggled with (1-based positions among the user's turns). */
    unclearAnswers: number[];
  };
}

/** Below this the recogniser was guessing at a good share of the words. */
export const UNCLEAR_BELOW = 0.65;

const round1 = (n: number) => Math.round(n * 10) / 10;
// Japanese is written without spaces, so count roughly two characters to a word.
const wordCount = (text: string) =>
  getPracticeLanguage().code === "ja"
    ? Math.round(text.replace(/[\s、。]/g, "").length / 2)
    : text.trim().split(/\s+/).filter(Boolean).length;

export function toTurnRecords(messages: VoiceMessage[]): TurnRecord[] {
  return messages
    .filter((m): m is VoiceMessage & { role: "user" | "assistant" } => m.role !== "system")
    .map((m) => ({
      role: m.role,
      content: m.content,
      speechMs: m.meta?.speechMs || undefined,
      longestPauseMs: m.meta?.longestPauseMs || undefined,
      responseDelayMs: m.meta?.responseDelayMs,
      pauses: m.meta?.pauses,
      startDelayMs: m.meta?.startDelayMs,
      clarity: m.meta?.clarity === undefined ? undefined : Math.round(m.meta.clarity * 1000) / 1000,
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
      hesitations: t.pauses?.filter((p) => p >= HESITATION_MS).length,
      startDelaySec: t.startDelayMs === undefined ? undefined : round1(t.startDelayMs / 1000),
      clarity: t.clarity,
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

  const measured = userTurns.filter((t) => t.pauses);
  const stalledMs = measured
    .flatMap((t) => t.pauses ?? [])
    .filter((p) => p >= HESITATION_MS)
    .reduce((sum, p) => sum + p, 0);
  const measuredTalkMs = measured.reduce((sum, t) => sum + (t.speechMs ?? 0), 0);
  const hesitations = answers.reduce((sum, a) => sum + (a.hesitations ?? 0), 0);
  const starts = answers
    .map((a) => a.startDelaySec)
    .filter((d): d is number => typeof d === "number");
  // Weight clarity by how long each answer was, so a one-word reply cannot swing it.
  const heard = answers.filter((a) => typeof a.clarity === "number" && a.speechSec > 0);
  const heardSec = heard.reduce((sum, a) => sum + a.speechSec, 0);
  const delivery: SessionMetrics["delivery"] = measured.length
    ? {
        hesitations,
        hesitationsPerMin:
          measuredTalkMs >= 10000 ? round1(hesitations / (measuredTalkMs / 60000)) : null,
        stalledShare:
          measuredTalkMs + stalledMs > 0 ? stalledMs / (measuredTalkMs + stalledMs) : null,
        avgStartDelaySec: starts.length
          ? round1(starts.reduce((sum, d) => sum + d, 0) / starts.length)
          : null,
        clarity: heardSec
          ? heard.reduce((sum, a) => sum + (a.clarity ?? 0) * a.speechSec, 0) / heardSec
          : null,
        unclearAnswers: answers
          .map((a, i) => (typeof a.clarity === "number" && a.clarity < UNCLEAR_BELOW ? i + 1 : 0))
          .filter(Boolean),
      }
    : undefined;

  return {
    answers,
    delivery,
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
  const d = m.delivery;
  if (d) {
    lines.push(
      `Hesitation pauses (1.5 seconds or longer, mid-answer): ${d.hesitations}` +
        (d.hesitationsPerMin !== null ? `, ${d.hesitationsPerMin} per minute of speech.` : "."),
    );
    if (d.stalledShare !== null && d.stalledShare >= 0.05)
      lines.push(`${Math.round(d.stalledShare * 100)}% of answering time was spent in those pauses.`);
    if (d.avgStartDelaySec !== null)
      lines.push(`Average time to begin answering after a question: ${d.avgStartDelaySec} seconds.`);
    if (d.clarity !== null) {
      lines.push(
        `Speech recogniser confidence: ${Math.round(d.clarity * 100)}% (below ${Math.round(UNCLEAR_BELOW * 100)}% means the words were hard to make out: mumbling, trailing off or rushing).` +
          (d.unclearAnswers.length
            ? ` Hard to make out in answer ${d.unclearAnswers.join(", ")}.`
            : ""),
      );
    }
  }
  if (m.totalWords > 0)
    lines.push(`The speaker said ${Math.round(m.talkShare * 100)}% of all words.`);
  return lines.join("\n");
}

type Vars = Record<string, string | number>;
/** English text with {placeholders}, and the values to put in them. Shown with t(text, vars). */
type Phrase = [text: string, vars?: Vars];

export interface DeliverySignal {
  label: string;
  value: string;
  valueVars?: Vars;
  /** "steady" and "watch" come from fixed thresholds; "na" means it was not measured. */
  state: "steady" | "watch" | "na";
  note: string;
  noteVars?: Vars;
}


/**
 * The measured delivery, each number judged against a fixed, stated threshold.
 * These describe how the speaker sounded. They are not a reading of how they felt.
 */
export function deliverySignals(m: SessionMetrics): DeliverySignal[] {
  const d = m.delivery;
  const signals: DeliverySignal[] = [];
  const add = (label: string, value: Phrase | null, watch: boolean, note: Phrase) =>
    signals.push({
      label,
      value: value ? value[0] : tx("Not measured"),
      valueVars: value?.[1],
      state: value === null ? "na" : watch ? "watch" : "steady",
      note: note[0],
      noteVars: note[1],
    });

  add(
    tx("Pace"),
    m.avgWpm !== null ? [tx("{wpm} words/min"), { wpm: m.avgWpm }] : null,
    m.avgWpm !== null && (m.avgWpm < 110 || m.avgWpm > 170),
    m.avgWpm !== null && m.avgWpm > 170
      ? [tx("Fast. Over 170 is hard to follow.")]
      : m.avgWpm !== null && m.avgWpm < 110
        ? [tx("Slow. Under 110 can sound unsure.")]
        : [tx("110 to 170 is easy to follow.")],
  );
  add(
    tx("Filler words"),
    m.fillersPerMin !== null
      ? [tx("{count} per minute"), { count: m.fillersPerMin }]
      : [tx("{count} in total"), { count: m.fillers }],
    (m.fillersPerMin ?? 0) > 4,
    [tx("Counted from the transcript, which can miss quiet ums. Over 4 a minute is noticeable.")],
  );
  if (!d) return signals;
  add(
    tx("Long pauses"),
    d.hesitationsPerMin !== null
      ? [tx("{count} per minute"), { count: d.hesitationsPerMin }]
      : ["{count}", { count: d.hesitations }],
    (d.hesitationsPerMin ?? 0) > 2,
    [
      d.hesitations === 1
        ? tx(
            "{count} pause of 1.5 s or more; the longest was {longest} s. Short pauses are fine and are not counted.",
          )
        : tx(
            "{count} pauses of 1.5 s or more; the longest was {longest} s. Short pauses are fine and are not counted.",
          ),
      { count: d.hesitations, longest: m.longestPauseSec },
    ],
  );
  add(
    tx("Time to start answering"),
    d.avgStartDelaySec !== null ? [tx("{seconds} s"), { seconds: d.avgStartDelaySec }] : null,
    (d.avgStartDelaySec ?? 0) > 3,
    [tx("From the end of the question to your first word. A second or two of thought is normal.")],
  );
  add(
    tx("Clear speech"),
    d.clarity !== null ? ["{percent}%", { percent: Math.round(d.clarity * 100) }] : null,
    d.clarity !== null && (d.clarity < UNCLEAR_BELOW || d.unclearAnswers.length > 0),
    d.unclearAnswers.length
      ? [
          tx(
            "How sure the speech recogniser was of your words. It struggled in answer {answers}: usually mumbling, trailing off or rushing.",
          ),
          { answers: d.unclearAnswers.join(", ") },
        ]
      : [
          tx(
            "How sure the speech recogniser was of your words. Mumbling, trailing off and rushing pull it down.",
          ),
        ],
  );
  return signals;
}

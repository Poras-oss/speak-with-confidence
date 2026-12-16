// Keeps a report tied to what was actually said: the transcript the report model
// reads has every reply numbered and measured, and what comes back is checked
// against the real replies before it is shown.
import type { AnswerFeedback } from "@/hooks/useGroqAI";
import { UNCLEAR_BELOW, type SessionMetrics, type TurnRecord } from "./speechMetrics";

/** Text reduced to lowercase words, so quotes match despite punctuation and spacing. */
export const normText = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/ +/g, " ")
    .trim();

/**
 * The conversation as the report model sees it. Each of the user's replies is
 * numbered, so feedback can name the reply it is about, and is followed by what
 * was measured for that reply.
 */
export function reportTranscript(
  turns: TurnRecord[],
  labels: { user: string; other: string },
  metrics: SessionMetrics,
): string {
  let answer = 0;
  return turns
    .map((turn) => {
      if (turn.role !== "user") return `${labels.other}: ${turn.content}`;
      const m = metrics.answers[answer];
      answer++;
      const measured = m
        ? [
            m.speechSec ? `${Math.round(m.speechSec)} s` : null,
            m.wpm !== null ? `${m.wpm} words/min` : null,
            `${m.fillers} filler word${m.fillers === 1 ? "" : "s"}`,
            m.hesitations ? `${m.hesitations} pause${m.hesitations === 1 ? "" : "s"} of 1.5 s+` : null,
            m.startDelaySec !== undefined ? `${m.startDelaySec} s to start` : null,
            m.clarity !== undefined && m.clarity < UNCLEAR_BELOW ? "hard to make out" : null,
          ].filter(Boolean)
        : [];
      return (
        `${labels.user} (reply ${answer}): ${turn.content}` +
        (measured.length ? `\n[measured for reply ${answer}: ${measured.join(", ")}]` : "")
      );
    })
    .join("\n\n");
}

/**
 * Checks each piece of feedback against the user's real replies.
 * - A quote must appear in a reply. One that does not is removed, never shown.
 * - The reply number is trusted only when the quote is found there; otherwise it
 *   is corrected to the reply that does contain the quote.
 */
export function groundAnswers(answers: AnswerFeedback[], turns: TurnRecord[]): AnswerFeedback[] {
  const replies = turns.filter((t) => t.role === "user").map((t) => normText(t.content));
  return answers.map((item) => {
    const quote = normText(item.quote);
    const claimed = item.answer && item.answer <= replies.length ? item.answer : undefined;
    if (!quote) return { ...item, answer: claimed };
    if (claimed && replies[claimed - 1].includes(quote)) return item;
    const found = replies.findIndex((reply) => reply.includes(quote));
    if (found >= 0) return { ...item, answer: found + 1 };
    // Not something the user said. Keep the feedback, drop the invented quote.
    return { ...item, quote: "", answer: claimed };
  });
}

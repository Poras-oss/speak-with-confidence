// The interviewer starts each turn with a tag such as [Q2] or [END] so the screen
// can show progress. The tag must never be spoken, so it is cut from the reply
// stream here, before the text reaches the voice.

export interface TurnTag {
  /** 1-based number of the planned question this turn belongs to. */
  question?: number;
  /** The interviewer has closed the interview. */
  end?: boolean;
}

const TAG = /^\s*\[\s*(?:Q\s*(\d+)|(END))\s*\]\s*/i;
// "[Q12]" plus some slack. Anything longer that has not closed is not a tag.
const MAX_TAG_LENGTH = 12;

export async function* stripTurnTag(
  source: AsyncIterable<string>,
  onTag: (tag: TurnTag) => void,
): AsyncGenerator<string> {
  let buffer = "";
  let decided = false;
  // The space after a tag can arrive in the next chunk.
  let trimNext = false;
  for await (const chunk of source) {
    if (decided) {
      const text = trimNext ? chunk.trimStart() : chunk;
      if (text) {
        trimNext = false;
        yield text;
      }
      continue;
    }
    buffer += chunk;
    const trimmed = buffer.trimStart();
    if (!trimmed) continue;
    if (trimmed[0] !== "[") {
      decided = true;
      yield buffer;
      continue;
    }
    const match = TAG.exec(buffer);
    if (match) {
      decided = true;
      onTag(match[2] ? { end: true } : { question: Number(match[1]) });
      const rest = buffer.slice(match[0].length);
      if (rest) yield rest;
      else trimNext = true;
      continue;
    }
    // A bracket that closed without being a tag, or ran on too long: ordinary text.
    if (trimmed.includes("]") || trimmed.length > MAX_TAG_LENGTH) {
      decided = true;
      yield buffer;
    }
  }
  if (!decided && buffer) yield buffer;
}

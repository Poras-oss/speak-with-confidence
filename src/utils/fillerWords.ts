import { getPracticeLanguage } from "@/config/practiceLanguage";

export const FILLER_WORDS = [
  "um", "uh", "like", "you know", "basically", "so", "actually",
  "literally", "kind of", "sort of", "i mean", "right",
];

// Common fillers in the other practice languages. Speech recognition often drops
// these, so counts outside English are a lower bound.
const OTHER_FILLERS: Record<string, string[]> = {
  hi: ["मतलब", "अच्छा तो", "वो क्या है", "यानी", "um", "uh", "actually", "basically"],
  ja: ["えーと", "えっと", "えー", "あのー", "そのー", "まあ", "なんか"],
  ko: ["음", "어", "저기", "이제", "약간"],
  pt: ["hum", "tipo", "né", "então", "sabe"],
  es: ["eh", "pues", "o sea", "bueno", "en plan", "sabes"],
  de: ["äh", "ähm", "also", "halt", "sozusagen", "quasi", "irgendwie"],
  fr: ["euh", "ben", "bah", "du coup", "en fait", "genre", "voilà"],
};

function countOtherFillers(transcript: string, fillers: string[], spaced: boolean): number {
  const lower = transcript.toLowerCase();
  let count = 0;
  for (const f of fillers) {
    // In languages written with spaces a filler must stand alone as a word.
    const re = spaced
      ? new RegExp(`(?<![\\p{L}\\p{M}])${f.replace(/ /g, "\\s+")}(?![\\p{L}\\p{M}])`, "giu")
      : new RegExp(f, "g");
    count += lower.match(re)?.length ?? 0;
  }
  return count;
}

export function countFillers(transcript: string): number {
  if (!transcript) return 0;
  const language = getPracticeLanguage().code;
  if (language !== "en") {
    return countOtherFillers(transcript, OTHER_FILLERS[language] ?? [], language !== "ja");
  }
  const lower = ` ${transcript.toLowerCase()} `;
  let count = 0;
  for (const f of FILLER_WORDS) {
    const re = new RegExp(`\\b${f.replace(/ /g, "\\s+")}\\b`, "g");
    const matches = lower.match(re);
    if (matches) count += matches.length;
  }
  return count;
}

function activeFillers(): string[] {
  const language = getPracticeLanguage().code;
  return language === "en" ? FILLER_WORDS : (OTHER_FILLERS[language] ?? []);
}

export function highlightFillers(transcript: string): { text: string; filler: boolean }[] {
  if (!transcript) return [];
  // Split keeping spaces so we can rebuild
  const tokens = transcript.split(/(\s+)/);
  return tokens.map((tok) => {
    const clean = tok.toLowerCase().replace(/[.,!?;:]/g, "");
    const isFiller = activeFillers().includes(clean);
    return { text: tok, filler: isFiller };
  });
}

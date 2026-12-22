// The language the user practises in.
//
// English is the default and the only language with a spoken interviewer. In the
// others the interviewer's words appear as text: the user reads the question and
// answers aloud, and the speech is transcribed in that language.

export interface PracticeLanguage {
  /** ISO 639-1 code, as Whisper expects it. */
  code: string;
  /** English name, used in instructions to the model. */
  name: string;
  /** The language's own name, shown in the interface. */
  native: string;
  /** BCP 47 tag for the browser's speech recognition. */
  speech: string;
}

export const PRACTICE_LANGUAGES: PracticeLanguage[] = [
  { code: "en", name: "English", native: "English", speech: "en-US" },
  { code: "hi", name: "Hindi", native: "हिन्दी", speech: "hi-IN" },
  { code: "ja", name: "Japanese", native: "日本語", speech: "ja-JP" },
  { code: "ko", name: "Korean", native: "한국어", speech: "ko-KR" },
  { code: "pt", name: "Portuguese", native: "Português", speech: "pt-BR" },
  { code: "es", name: "Spanish", native: "Español", speech: "es-ES" },
  { code: "de", name: "German", native: "Deutsch", speech: "de-DE" },
  { code: "fr", name: "French", native: "Français", speech: "fr-FR" },
];

export const PRACTICE_LANGUAGE_CODES = PRACTICE_LANGUAGES.map((l) => l.code);

const SETTINGS_KEY = "mockaloud:settings";

export function findPracticeLanguage(code: string | undefined): PracticeLanguage {
  return PRACTICE_LANGUAGES.find((l) => l.code === code) ?? PRACTICE_LANGUAGES[0];
}

/**
 * The language chosen in Settings. Read straight from storage so that speech and
 * model code deep in the app agree without the choice being passed through every
 * component.
 */
export function getPracticeLanguage(): PracticeLanguage {
  if (typeof window === "undefined") return PRACTICE_LANGUAGES[0];
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    const code = raw ? (JSON.parse(raw) as { practiceLanguage?: string }).practiceLanguage : "";
    return findPracticeLanguage(code);
  } catch {
    return PRACTICE_LANGUAGES[0];
  }
}

export const practisingEnglish = () => getPracticeLanguage().code === "en";

/** Added to every request to the model. Empty when practising in English. */
export function languageInstruction(): string {
  const lang = getPracticeLanguage();
  if (lang.code === "en") return "";
  return (
    `\n\nLANGUAGE: The user is practising in ${lang.name}. Write everything the user will read ` +
    `or hear in ${lang.name}: questions, replies, feedback, rewritten answers and drills. Their ` +
    `answers are transcribed ${lang.name} speech; quote them exactly as written. Where these ` +
    `instructions treat English as the language being practised, apply that to ${lang.name} ` +
    `instead. If the response is JSON, keep every key and every fixed or enumerated value ` +
    `exactly as specified, in English, and write only the free-text values in ${lang.name}.`
  );
}

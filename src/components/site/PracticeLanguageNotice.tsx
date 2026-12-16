import { useEffect, useState } from "react";
import { findPracticeLanguage } from "@/config/practiceLanguage";
import { LOCALE_STORAGE_KEY } from "./SitePage";

const DISMISSED_KEY = "site:languageNoticeDismissed";

// Offer text for each practice language other than English, in that language.
const OFFERS: Record<string, { text: string; action: string }> = {
  hi: {
    text: "प्रैक्टिस अभी English में है। हिन्दी चुनने पर सवाल स्क्रीन पर लिखे दिखेंगे।",
    action: "हिन्दी में प्रैक्टिस करें",
  },
  ja: {
    text: "現在の練習言語は英語です。日本語にすると、質問は文字で表示されます。",
    action: "日本語で練習する",
  },
  ko: {
    text: "현재 연습 언어는 영어입니다. 한국어로 바꾸면 질문이 글로 표시됩니다.",
    action: "한국어로 연습하기",
  },
  pt: {
    text: "A prática está em inglês. Em português, as perguntas aparecem em texto.",
    action: "Praticar em português",
  },
  es: {
    text: "La práctica está en inglés. En español, las preguntas aparecen como texto.",
    action: "Practicar en español",
  },
  de: {
    text: "Das Training läuft auf Englisch. Auf Deutsch erscheinen die Fragen als Text.",
    action: "Auf Deutsch üben",
  },
  fr: {
    text: "L'entraînement est en anglais. En français, les questions s'affichent à l'écran.",
    action: "S'entraîner en français",
  },
};

/** The visitor's own language, if it is one we can run practice in: the page language they came from, else the browser's. */
function visitorLanguage(): string | undefined {
  let lang = "";
  try {
    lang = localStorage.getItem(LOCALE_STORAGE_KEY) ?? "";
  } catch {
    // Fall through to the browser language.
  }
  if (!lang || lang === "en") lang = navigator.language || "";
  const code = lang.toLowerCase().split("-")[0];
  return code in OFFERS ? code : undefined;
}

/**
 * Practice starts in English, which many visitors from other countries want. This
 * offers their own language once, in that language.
 */
export function PracticeLanguageNotice({
  current,
  onChoose,
}: {
  /** Code of the practice language in Settings. */
  current: string | undefined;
  onChoose: (code: string) => void;
}) {
  const [code, setCode] = useState<string>();

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISSED_KEY)) return;
    } catch {
      // Show it anyway.
    }
    setCode(visitorLanguage());
  }, []);

  const dismiss = () => {
    setCode(undefined);
    try {
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Nothing to remember it with.
    }
  };

  if (!code || findPracticeLanguage(current).code !== "en") return null;
  const offer = OFFERS[code];
  return (
    <div
      role="status"
      lang={code}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-xl flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground shadow-lg"
    >
      <p className="min-w-[12rem] flex-1">{offer.text}</p>
      <button
        type="button"
        className="rounded-lg bg-primary px-3 py-1.5 font-medium text-primary-foreground"
        onClick={() => {
          onChoose(code);
          dismiss();
        }}
      >
        {offer.action}
      </button>
      <button
        type="button"
        aria-label="Dismiss"
        className="rounded-md px-2 text-lg leading-none text-muted-foreground hover:text-foreground"
        onClick={dismiss}
      >
        ×
      </button>
    </div>
  );
}

// Interface language for the app (buttons, labels, messages).
//
// English text is the key. A component writes t("Start a mock interview") and gets
// the translation for the current interface language, or the English itself when
// there is none. Translations live in ./ui/<code>.json as { "English": "Translated" }.
//
// This is separate from the practice language (config/practiceLanguage), which is
// the language the user speaks and the AI replies in. Someone can read the
// interface in Japanese and practise in English.
import { useCallback, useSyncExternalStore } from "react";

export interface UiLanguage {
  /** Matches the site's locale folders and the dictionary file name. */
  code: string;
  native: string;
}

export const UI_LANGUAGES: UiLanguage[] = [
  { code: "en", native: "English" },
  { code: "hi", native: "हिन्दी" },
  { code: "ja", native: "日本語" },
  { code: "ko", native: "한국어" },
  { code: "pt-br", native: "Português (Brasil)" },
  { code: "es", native: "Español" },
  { code: "de", native: "Deutsch" },
  { code: "fr", native: "Français" },
];

const STORAGE_KEY = "mockaloud:uiLanguage";
/** Set by the content pages: the language of the page the visitor last read. */
const SITE_LOCALE_KEY = "site:locale";

type Dictionary = Record<string, string>;
const files = import.meta.glob<{ default: Dictionary }>("./ui/*.json");

let current = "en";
let dictionary: Dictionary = {};
let version = 0;
let started = false;
const listeners = new Set<() => void>();

const isSupported = (code: string) => UI_LANGUAGES.some((l) => l.code === code);

/** The visitor's saved choice, else the language of the page they came from, else the browser's. */
function detect(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && isSupported(saved)) return saved;
    const fromSite = localStorage.getItem(SITE_LOCALE_KEY);
    if (fromSite && isSupported(fromSite)) return fromSite;
  } catch {
    // Fall through to the browser language.
  }
  const browser = (navigator.language || "en").toLowerCase();
  if (isSupported(browser)) return browser;
  const base = browser.split("-")[0];
  return UI_LANGUAGES.find((l) => l.code.split("-")[0] === base)?.code ?? "en";
}

async function load(code: string) {
  const loader = files[`./ui/${code}.json`];
  const next = loader ? (await loader()).default : {};
  // A newer choice may have been made while this one was loading.
  if (code !== current) return;
  dictionary = next;
  version++;
  listeners.forEach((notify) => notify());
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  current = detect();
  if (current !== "en") void load(current);
}

function subscribe(listener: () => void) {
  start();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setUiLanguage(code: string) {
  if (!isSupported(code)) return;
  current = code;
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // The choice still applies for this visit.
  }
  if (code === "en") {
    dictionary = {};
    version++;
    listeners.forEach((notify) => notify());
  } else {
    void load(code);
  }
}

/** Fills {name} placeholders. */
function fill(text: string, vars?: Record<string, string | number>): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in vars ? String(vars[name]) : whole,
  );
}

/**
 * Marks a string that lives in data (a config array, a constant) so the
 * extraction script finds it. It returns the string unchanged; translate it where
 * it is shown, with t(value).
 */
export const tx = <T extends string>(text: T): T => text;

/**
 * Returns t(text, vars?). `text` is the English, written as a plain string
 * literal so the extraction script can find it. Use {name} placeholders for
 * values: t("{count} questions", { count }).
 */
export function useT() {
  // The server and the first client render use English, then the saved language applies.
  const loaded = useSyncExternalStore(
    subscribe,
    () => version,
    () => 0,
  );
  return useCallback(
    (text: string, vars?: Record<string, string | number>) => fill(dictionary[text] ?? text, vars),
    // `loaded` changes whenever a dictionary arrives, which is when t must give new results.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [loaded],
  );
}

/** The current interface language code and a setter, for the Settings picker. */
export function useUiLanguage(): [string, (code: string) => void] {
  useSyncExternalStore(
    subscribe,
    () => version,
    () => 0,
  );
  return [current, setUiLanguage];
}

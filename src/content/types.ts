// The shape of a content page. Every page is one data file per language under
// src/content/<locale>/<id>.ts, and all languages of a page have the same blocks
// in the same order, so a translation can be checked against the English file.
//
// Inline text (marked `Inline` below) supports exactly two pieces of markup:
//   [link text](/english/path)   an internal link. Always write the English path;
//                                the renderer adds the language prefix.
//   [^2]                         a citation of entry 2 in `sources`.
// Anything else is shown as written.
//
// In any string, {brand} is replaced with the product name, {price} with the Premium
// price for the visitor's country and {free} with zero in that currency.

export type Inline = string;

export type Block =
  | { t: "h2" | "h3"; text: string }
  | { t: "p"; text: Inline }
  | { t: "ul" | "ol"; items: Inline[] }
  /** A sample answer, set apart from the advice around it. */
  | { t: "answer"; text: string }
  /** A sample exchange. `who` is "i" for the interviewer and "y" for the candidate. */
  | { t: "talk"; lines: { who: "i" | "y"; text: string }[]; caption?: string }
  /** `head[0]` may be "". The first cell of each row is its row header. */
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "faq"; items: { q: string; a: string }[] }
  /** An interactive tool, placed where it should appear. */
  | { t: "tool"; id: "filler-counter" | "star-checker" };

export interface Source {
  /** Who wrote or published it, with the year. */
  by: string;
  /** The source's own title, left in its original language. */
  title: string;
  url: string;
  /** What kind of source it is, when that changes how far to trust it. */
  note?: string;
}

export interface PageContent {
  /** <title>, without the brand suffix. */
  title: string;
  /** Meta description. */
  description: string;
  h1: string;
  /** The direct answer to the search, in two or three sentences. */
  lead: string;
  /** One or two sentences above the closing button. Omit for the default. */
  closing?: string;
  blocks: Block[];
  sources?: Source[];
}

/** Interface text shared by every page, one file per language (ui.ts). */
export interface UiStrings {
  /** The language's own name, e.g. "Deutsch". */
  languageName: string;
  startShort: string;
  startLong: string;
  home: string;
  published: string;
  updated: string;
  sourcesHeading: string;
  sampleAnswer: string;
  interviewer: string;
  you: string;
  closeTitle: string;
  closeDefault: string;
  otherLanguages: string;
  /** Shown on translated pages: practice starts in English and can be switched. Empty for English. */
  practiceNotice: string;
  /** Short navigation name for each page, keyed by page id. */
  labels: Record<string, string>;
  counter: {
    label: string;
    placeholder: string;
    speak: string;
    stop: string;
    clear: string;
    listening: string;
    idle: string;
    noSpeech: string;
    micBlocked: string;
    micStopped: string;
    words: string;
    fillers: string;
    per100: string;
    perMinute: string;
    maybe: string;
    found: string;
    marked: string;
  };
  star: {
    label: string;
    placeholder: string;
    trySample: string;
    clear: string;
    note: string;
    /** An English sample answer for the "try a sample" button. Keep it in English in every language. */
    sample: string;
    words: string;
    time: string;
    actionShare: string;
    checklist: string;
    labelled: string;
    situation: string;
    task: string;
    action: string;
    result: string;
    checkParts: string;
    checkAction: string;
    checkNumber: string;
    checkFirst: string;
    checkLength: string;
  };
}

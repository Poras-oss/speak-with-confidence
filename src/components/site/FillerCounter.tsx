import { useEffect, useMemo, useRef, useState } from "react";
import type { UiStrings } from "@/content/types";

// Sounds and phrases that are fillers almost every time they appear.
const ALWAYS: [label: string, pattern: string][] = [
  ["um", "u+m+"],
  ["uh", "u+h+m*"],
  ["er", "e+r+m*"],
  ["hmm", "h+m+"],
  ["you know", "you\\s+know"],
  ["I mean", "i\\s+mean"],
  ["basically", "basically"],
  ["literally", "literally"],
  ["actually", "actually"],
];
// Words that are fillers only some of the time ("like" in "I like it" is not one).
const SOMETIMES: [label: string, pattern: string][] = [
  ["like", "like"],
  ["so", "so"],
  ["right", "right"],
  ["well", "well"],
  ["just", "just"],
  ["kind of", "kind\\s+of"],
  ["sort of", "sort\\s+of"],
];

const ALL = [
  ...ALWAYS.map(([label, pattern]) => ({ label, pattern, maybe: false })),
  ...SOMETIMES.map(([label, pattern]) => ({ label, pattern, maybe: true })),
];
const MATCHER = new RegExp(
  `\\b(?:${ALL.map((f, i) => `(?<f${i}>${f.pattern})`).join("|")})\\b`,
  "gi",
);

interface Segment {
  text: string;
  maybe?: boolean;
  filler?: boolean;
}

export function analyse(text: string) {
  const counts = new Map<string, number>();
  const segments: Segment[] = [];
  let last = 0;
  for (const m of text.matchAll(MATCHER)) {
    const idx = ALL.findIndex((_, i) => m.groups?.[`f${i}`] !== undefined);
    if (idx < 0 || m.index === undefined) continue;
    const f = ALL[idx];
    counts.set(f.label, (counts.get(f.label) ?? 0) + 1);
    if (m.index > last) segments.push({ text: text.slice(last, m.index) });
    segments.push({ text: m[0], filler: true, maybe: f.maybe });
    last = m.index + m[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const found = ALL.filter((f) => counts.has(f.label))
    .map((f) => ({ label: f.label, maybe: f.maybe, count: counts.get(f.label) ?? 0 }))
    .sort((a, b) => b.count - a.count);
  const sure = found.filter((f) => !f.maybe).reduce((n, f) => n + f.count, 0);
  const maybe = found.filter((f) => f.maybe).reduce((n, f) => n + f.count, 0);
  return { words, sure, maybe, found, segments };
}

type Recognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};

function recognitionCtor(): (new () => Recognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null) as (new () => Recognition) | null;
}

export function FillerCounter({ s }: { s: UiStrings["counter"] }) {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [spokenSec, setSpokenSec] = useState(0);
  const [micError, setMicError] = useState("");
  const rec = useRef<Recognition | null>(null);
  const startedAt = useRef(0);

  useEffect(() => setCanListen(!!recognitionCtor()), []);
  useEffect(() => () => rec.current?.stop(), []);

  const result = useMemo(() => analyse(text), [text]);
  const per100 = result.words ? Math.round((result.sure / result.words) * 1000) / 10 : 0;
  const perMin = spokenSec >= 10 ? Math.round((result.sure / (spokenSec / 60)) * 10) / 10 : null;

  function toggleMic() {
    if (listening) {
      rec.current?.stop();
      return;
    }
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    const r = new Ctor();
    r.continuous = true;
    r.interimResults = false;
    r.lang = "en-US";
    r.onresult = (e) => {
      let added = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) added += e.results[i][0].transcript;
      }
      if (added) setText((t) => (t && !/\s$/.test(t) ? `${t} ` : t) + added.trim());
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed") setMicError(s.micBlocked);
      else if (e.error !== "no-speech" && e.error !== "aborted") setMicError(s.micStopped);
    };
    r.onend = () => {
      setListening(false);
      setSpokenSec((s) => s + (Date.now() - startedAt.current) / 1000);
    };
    setMicError("");
    startedAt.current = Date.now();
    rec.current = r;
    r.start();
    setListening(true);
  }

  function clear() {
    rec.current?.stop();
    setText("");
    setSpokenSec(0);
    setMicError("");
  }

  return (
    <div className="fw">
      <label htmlFor="fw-text" className="sr-only">
        {s.label}
      </label>
      <textarea
        id="fw-text"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          // Typed or pasted text has no speaking time, so a per-minute rate would be wrong.
          if (!listening) setSpokenSec(0);
        }}
        placeholder={s.placeholder}
      />
      <div className="fw__bar">
        {canListen && (
          <button type="button" className="lp-btn lp-btn--sm" onClick={toggleMic} aria-pressed={listening}>
            {listening ? s.stop : s.speak}
          </button>
        )}
        <button type="button" className="fw__ghost" onClick={clear} disabled={!text && !listening}>
          {s.clear}
        </button>
        <span className="fw__note" role="status">
          {micError ||
            (listening
              ? s.listening
              : canListen
                ? s.idle
                : s.noSpeech)}
        </span>
      </div>

      <dl className="fw__stats" aria-live="polite">
        <div>
          <dt>{s.words}</dt>
          <dd>{result.words}</dd>
        </div>
        <div>
          <dt>{s.fillers}</dt>
          <dd>{result.sure}</dd>
        </div>
        <div>
          <dt>{s.per100}</dt>
          <dd>{per100}</dd>
        </div>
        {perMin !== null && (
          <div>
            <dt>{s.perMinute}</dt>
            <dd>{perMin}</dd>
          </div>
        )}
        <div>
          <dt>{s.maybe}</dt>
          <dd>{result.maybe}</dd>
        </div>
      </dl>

      {result.found.length > 0 && (
        <>
          <h3>{s.found}</h3>
          <ul className="fw__found">
            {result.found.map((f) => (
              <li key={f.label} data-maybe={f.maybe ? "" : undefined}>
                {f.label} × {f.count}
              </li>
            ))}
          </ul>
          <h3>{s.marked}</h3>
          <p className="fw__marked">
            {result.segments.map((s, i) =>
              s.filler ? (
                <mark key={i} data-maybe={s.maybe ? "" : undefined}>
                  {s.text}
                </mark>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </p>
        </>
      )}
    </div>
  );
}

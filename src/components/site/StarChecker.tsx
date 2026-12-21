import { useMemo, useState } from "react";
import type { UiStrings } from "@/content/types";

type Part = "s" | "t" | "a" | "r";

// Words and phrases that suggest which part of a STAR answer a sentence belongs to.
// This is pattern matching, not understanding: the page says so.
const CUES: Record<Part, RegExp[]> = {
  s: [
    /\b(last|this|in|during|early|late) (year|month|week|quarter|semester|20\d\d)\b/i,
    /\b(at my|in my|at our|when i was|while i was|at the time|back when)\b/i,
    /\b(we were|there was|there were|the team was|the company was|had been)\b/i,
  ],
  t: [
    /\b(i was responsible|my (task|job|role|goal|responsibility)|i (owned|had to|needed to|was asked to|was in charge))\b/i,
    /\b(the goal was|the aim was|the problem was|the challenge was|our target)\b/i,
  ],
  a: [
    /\bi (built|wrote|led|designed|created|called|met|asked|proposed|decided|set up|changed|fixed|analy[sz]ed|measured|timed|listed|found|checked|talked|spoke|explained|organi[sz]ed|trained|paired|added|removed|tested|shipped|launched|scheduled|drafted|presented|emailed|confirmed|reported|reviewed|planned|learned to|started|moved|told|worked)\b/i,
    /\b(first,? i|then i|next,? i|so i|after that,? i|i then|i also)\b/i,
  ],
  r: [
    /\b(as a result|in the end|the result|this led to|which led to|since then|ended up|by the end)\b/i,
    /\b(reduced|increased|improved|saved|cut|dropped|fell|rose|grew|went from|doubled|halved|renewed|signed|adopted|on time)\b/i,
    /\bi learned\b/i,
  ],
};
const ORDER: Part[] = ["s", "t", "a", "r"];
const HAS_NUMBER =
  /\d|percent|\b(half|double|twice|third|quarter|one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)\b/i;
const WORDS_PER_MINUTE = 150;

const countWords = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);

export function analyseStar(text: string) {
  const sentences = text.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
  let previous: Part = "s";
  const labelled = sentences.map((sentence) => {
    const scores = ORDER.map((p) => CUES[p].filter((re) => re.test(sentence)).length);
    const best = Math.max(...scores);
    // A sentence with no cue continues the part before it. Ties go to the later part,
    // because answers move forward through S, T, A, R.
    const part = best === 0 ? previous : ORDER[scores.lastIndexOf(best)];
    previous = part;
    return { sentence, part };
  });

  const words = countWords(text);
  const wordsIn = (p: Part) =>
    labelled.filter((l) => l.part === p).reduce((n, l) => n + countWords(l.sentence), 0);
  const found = Object.fromEntries(ORDER.map((p) => [p, labelled.some((l) => l.part === p)])) as Record<Part, boolean>;
  const i = text.match(/\bI\b/g)?.length ?? 0;
  const we = text.match(/\bwe\b/gi)?.length ?? 0;

  return {
    labelled,
    words,
    seconds: Math.round((words / WORDS_PER_MINUTE) * 60),
    actionShare: words ? Math.round((wordsIn("a") / words) * 100) : 0,
    found,
    checks: {
      parts: ORDER.every((p) => found[p]),
      action: words > 0 && wordsIn("a") / words >= 0.5,
      number: labelled.some((l) => l.part === "r" && HAS_NUMBER.test(l.sentence)),
      first: i > 0 && i >= we,
      length: words >= 150 && words <= 300,
    },
  };
}

export function StarChecker({ s }: { s: UiStrings["star"] }) {
  const [text, setText] = useState("");
  const result = useMemo(() => analyseStar(text), [text]);
  const partName: Record<Part, string> = {
    s: s.situation,
    t: s.task,
    a: s.action,
    r: s.result,
  };
  const checks: [boolean, string][] = [
    [result.checks.parts, s.checkParts],
    [result.checks.action, s.checkAction],
    [result.checks.number, s.checkNumber],
    [result.checks.first, s.checkFirst],
    [result.checks.length, s.checkLength],
  ];

  return (
    <div className="fw">
      <label htmlFor="star-text" className="sr-only">
        {s.label}
      </label>
      <textarea
        id="star-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={s.placeholder}
      />
      <div className="fw__bar">
        <button type="button" className="fw__ghost" onClick={() => setText(s.sample)}>
          {s.trySample}
        </button>
        <button type="button" className="fw__ghost" onClick={() => setText("")} disabled={!text}>
          {s.clear}
        </button>
        <span className="fw__note">{s.note}</span>
      </div>

      <dl className="fw__stats" aria-live="polite">
        <div>
          <dt>{s.words}</dt>
          <dd>{result.words}</dd>
        </div>
        <div>
          <dt>{s.time}</dt>
          <dd>
            {Math.floor(result.seconds / 60)}:{String(result.seconds % 60).padStart(2, "0")}
          </dd>
        </div>
        <div>
          <dt>{s.actionShare}</dt>
          <dd>{result.actionShare}%</dd>
        </div>
      </dl>

      {result.words > 0 && (
        <>
          <h3>{s.checklist}</h3>
          <ul className="st__checks">
            {checks.map(([ok, label]) => (
              <li key={label} data-ok={ok ? "" : undefined}>
                <span aria-hidden="true">{ok ? "✓" : "○"}</span>
                {label}
              </li>
            ))}
          </ul>
          <h3>{s.labelled}</h3>
          <ol className="st__lines">
            {result.labelled.map((l, i) => (
              <li key={i} data-part={l.part}>
                <b>{partName[l.part]}</b>
                {l.sentence}
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

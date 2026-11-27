// "One question, start to finish": a pinned section in the same print style as
// the hero. Four index cards are dealt onto a pile as the visitor scrolls: the
// question, the spoken answer, the follow-up, and the report.
import { useRef, type ReactNode } from "react";
import { clamp, ramp, useScrollScene } from "./scene";

const STEPS = [
  {
    n: "01",
    title: "It asks",
    body: "A real question, drafted from your resume and the job post before you start.",
    at: 0.0,
  },
  {
    n: "02",
    title: "You answer out loud",
    body: "No typing. You talk, it listens, and you can interrupt each other.",
    at: 0.25,
  },
  {
    n: "03",
    title: "It pushes back",
    body: "A vague answer gets a follow-up, the way a real interviewer would ask it.",
    at: 0.5,
  },
  {
    n: "04",
    title: "You see what you said",
    body: "The report quotes your words, names what was missing and shows a stronger version.",
    at: 0.75,
  },
];

const QUESTION = "Your resume says you cut checkout failures by 40%. What was actually breaking?";
const ANSWER: { text: string; filler?: boolean }[] = [
  { text: "Um,", filler: true },
  { text: "so" },
  { text: "basically", filler: true },
  { text: "the retries were double-charging people, and we kind of fixed it before the release." },
];
const FOLLOW_UP = '"We" fixed it. What did you personally change, and how did you know it worked?';

// Resting tilt of each card on the pile.
const TILT = [-3, 2, -2, 1.5];
// Bar heights for the spoken-answer waveform (percent).
const BARS = Array.from({ length: 44 }, (_, i) =>
  Math.round(18 + 82 * Math.abs(Math.sin(i * 0.61) * Math.sin(i * 0.17 + 1.1))),
);

function Words({ text, from, to }: { text: string; from: number; to: number }) {
  return (
    <span data-words data-from={from} data-to={to}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="transition-opacity duration-150">
          {w}{" "}
        </span>
      ))}
    </span>
  );
}

function Card({
  index,
  tone,
  children,
}: {
  index: number;
  tone: "ink" | "paper";
  children: ReactNode;
}) {
  return (
    <div
      data-card={index}
      className={`absolute inset-x-0 top-0 rounded-md p-6 md:p-8 will-change-transform ${
        tone === "ink"
          ? "bg-primary text-primary-foreground"
          : "bg-[#fffdfa] text-warm border-2 border-warm shadow-[8px_8px_0_0_var(--you)]"
      }`}
      style={{ transform: "translateY(120vh)" }}
    >
      {children}
    </div>
  );
}

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollScene(sectionRef, (p) => {
    const section = sectionRef.current;
    if (!section) return;
    const vh = window.innerHeight;

    // Deal the cards. Each one slides up and settles; the ones beneath it are
    // nudged up and back so their top edges stay visible.
    section.querySelectorAll<HTMLElement>("[data-card]").forEach((el) => {
      const i = Number(el.dataset.card);
      const arrive = i === 0 ? 1 : ramp(p, STEPS[i].at - 0.06, STEPS[i].at + 0.06);
      let buried = 0;
      for (let j = i + 1; j < STEPS.length; j++)
        buried += ramp(p, STEPS[j].at - 0.06, STEPS[j].at + 0.06);
      const y = (1 - arrive) * vh * 0.9 - buried * 30;
      const rotate = TILT[i] + (1 - arrive) * 9;
      const scale = 1 - buried * 0.035;
      el.style.transform = `translateY(${y}px) rotate(${rotate}deg) scale(${scale})`;
      el.style.zIndex = String(i + 1);
    });

    let active = 0;
    STEPS.forEach((s, i) => {
      if (p >= s.at - 0.02) active = i;
    });
    section.querySelectorAll<HTMLElement>("[data-step]").forEach((el, i) => {
      el.dataset.on = i === active ? "true" : "false";
    });

    section.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
      const k = clamp(
        (p - Number(el.dataset.from)) / (Number(el.dataset.to) - Number(el.dataset.from)),
      );
      const lit = Math.round(k * el.children.length);
      for (let i = 0; i < el.children.length; i++) {
        (el.children[i] as HTMLElement).style.opacity = i < lit ? "1" : "0.18";
      }
    });
    const bars = section.querySelectorAll<HTMLElement>("[data-bar]");
    const litBars = Math.round(ramp(p, 0.3, 0.46) * bars.length);
    bars.forEach((bar, i) => {
      bar.style.opacity = i < litBars ? "1" : "0.22";
    });
    section.querySelectorAll<HTMLElement>("[data-strike]").forEach((el) => {
      el.style.backgroundSize = `${ramp(p, 0.56, 0.62) * 100}% 3px`;
    });
    section.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      const k = ramp(p, Number(el.dataset.from), Number(el.dataset.to));
      el.textContent = String(Math.round(Number(el.dataset.count) * k));
    });
  });

  return (
    <section
      ref={sectionRef}
      id="how"
      className="relative h-[460vh] bg-tint"
      aria-label="How a mock interview works"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="h-full max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-16 lg:items-center">
          {/* Steps */}
          <div>
            <p className="font-mono text-xs md:text-sm text-primary mb-5 lg:mb-8">
              No. 02 <span className="text-warm/70">/ One question, start to finish</span>
            </p>
            <ol className="lg:space-y-5">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  data-step
                  data-on={i === 0 ? "true" : "false"}
                  className="group grid grid-cols-[auto_1fr] gap-x-4 max-lg:data-[on=false]:hidden"
                >
                  <span className="font-mono text-sm pt-2 text-warm/50 group-data-[on=true]:text-primary">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-3xl md:text-5xl font-bold tracking-[-0.035em] leading-[1.02] text-warm/35 transition-colors duration-300 group-data-[on=true]:text-primary">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-base md:text-lg text-warm leading-snug max-w-md hidden group-data-[on=true]:block">
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* The pile of cards */}
          <div className="relative h-[46vh] lg:h-[56vh] max-w-xl w-full mx-auto lg:mx-0">
            <Card index={0} tone="ink">
              <p className="font-mono text-xs opacity-70">Q.</p>
              <p className="mt-3 text-xl md:text-3xl font-medium leading-snug tracking-[-0.01em]">
                <Words text={QUESTION} from={0.02} to={0.16} />
              </p>
              <p className="mt-6 font-mono text-xs opacity-70">Interviewer · from your resume</p>
            </Card>

            <Card index={1} tone="paper">
              <div className="flex items-center justify-between font-mono text-xs text-warm-muted">
                <span>Your answer, as spoken</span>
                <span>0:14</span>
              </div>
              <div className="mt-4 flex items-center gap-[3px] h-12" aria-hidden="true">
                {BARS.map((h, i) => (
                  <span
                    key={i}
                    data-bar
                    className="flex-1 rounded-full bg-you"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <p className="mt-5 text-lg md:text-2xl leading-[1.45] tracking-[-0.01em]">
                <span data-words data-from={0.3} data-to={0.46}>
                  {ANSWER.map((part, i) => (
                    <span
                      key={i}
                      className={`transition-opacity duration-150 ${part.filler ? "text-you font-medium" : ""}`}
                    >
                      {part.text}{" "}
                    </span>
                  ))}
                </span>
              </p>
            </Card>

            <Card index={2} tone="ink">
              <p className="font-mono text-xs opacity-70">Follow-up</p>
              <p className="mt-3 text-base md:text-lg opacity-90">
                You said{" "}
                <span
                  data-strike
                  className="bg-no-repeat bg-[position:0_58%] bg-[linear-gradient(var(--tint),var(--tint))]"
                  style={{ backgroundSize: "0% 3px" }}
                >
                  "we kind of fixed it"
                </span>
              </p>
              <p className="mt-4 text-xl md:text-3xl font-medium leading-snug tracking-[-0.01em]">
                <Words text={FOLLOW_UP} from={0.6} to={0.72} />
              </p>
            </Card>

            <Card index={3} tone="paper">
              <div className="flex items-center justify-between font-mono text-xs text-warm-muted">
                <span>Your report</span>
                <span>Example</span>
              </div>
              <div className="mt-4 space-y-3 text-[15px] md:text-base leading-relaxed">
                <p className="text-warm-muted">
                  You said:{" "}
                  <span className="text-warm italic">"we kind of fixed it before the release"</span>
                </p>
                <p>
                  <span className="text-amber-soft font-semibold">Missing: </span>your own action,
                  and proof that it worked.
                </p>
                <p>
                  <span className="text-success font-semibold">Stronger: </span>"I reproduced the
                  double charge with a timeout test, then added an idempotency key to the charge
                  call."
                </p>
              </div>
              <dl className="mt-5 pt-4 grid grid-cols-3 gap-3 border-t-2 border-warm">
                {[
                  [152, "words / min"],
                  [7, "filler words"],
                  [14, "second answer"],
                ].map(([value, unit]) => (
                  <div key={unit}>
                    <dd className="text-2xl md:text-4xl font-bold tracking-tight tabular-nums text-primary">
                      <span data-count={value} data-from={0.8} data-to={0.92}>
                        {value}
                      </span>
                    </dd>
                    <dt className="font-mono text-[11px] text-warm-muted">{unit}</dt>
                  </div>
                ))}
              </dl>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

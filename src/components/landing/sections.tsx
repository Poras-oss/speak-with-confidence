import { useEffect, useRef, useState, type ReactNode } from "react";
import { PERSONAS, type PersonaId } from "@/config/interview";
import { ReportShot } from "./ReportShot";

/* ------------------------------------------------------------------------- */
/* Shared                                                                    */
/* ------------------------------------------------------------------------- */

/** Fades children up the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** A quiet label above a heading. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-sm font-medium text-warm-muted mb-4">{children}</p>;
}

/** Italic serif accent for the one emphasised phrase in a headline. */
export function Em({ children }: { children: ReactNode }) {
  return <em className="font-serif-display italic font-normal text-interviewer">{children}</em>;
}

const heading = "font-semibold tracking-[-0.03em] leading-[1.04] text-warm";

/* ------------------------------------------------------------------------- */
/* Features                                                                  */
/* ------------------------------------------------------------------------- */

const PERSONA_REPLY: Record<PersonaId, string> = {
  friendly: "Thanks, that helps. Could you tell me a little more about what you did yourself?",
  neutral: "Understood. What was your specific contribution?",
  tough:
    "That's the team's result. I asked about yours. What did you change, and how do you know it worked?",
};

function PersonaDemo() {
  const [persona, setPersona] = useState<PersonaId>("tough");
  return (
    <div>
      <div
        className="inline-flex rounded-lg border border-border p-1 mb-5"
        role="group"
        aria-label="Interviewer style"
      >
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            onClick={() => setPersona(p.id)}
            aria-pressed={persona === p.id}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              persona === p.id ? "bg-warm text-background" : "text-warm-muted hover:text-warm"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <p className="text-sm text-warm-muted mb-2">
        <span className="text-you font-medium">You:</span> "We improved the pipeline a lot."
      </p>
      <p
        key={persona}
        className="text-lg md:text-xl text-warm leading-snug animate-fade-up min-h-[5.5rem]"
      >
        <span className="text-interviewer font-medium text-sm block mb-1">Interviewer</span>"
        {PERSONA_REPLY[persona]}"
      </p>
    </div>
  );
}

function Tile({
  className = "",
  title,
  body,
  children,
  delay = 0,
}: {
  className?: string;
  title: string;
  body: string;
  children?: ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <article className="h-full rounded-2xl border border-border bg-card p-7 md:p-8">
        <h3 className="text-xl font-semibold tracking-tight text-warm">{title}</h3>
        <p className="mt-2 text-[15px] text-warm-muted leading-relaxed max-w-prose">{body}</p>
        {children && <div className="mt-6">{children}</div>}
      </article>
    </Reveal>
  );
}

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <Eyebrow>The report</Eyebrow>
          <h2 className={`text-4xl md:text-6xl max-w-3xl ${heading}`}>
            Feedback you can <Em>check</Em> against what you said.
          </h2>
          <p className="mt-6 text-lg text-warm-muted leading-relaxed max-w-2xl">
            Every point in the report is tied to a quote from your own answer: what you said, what
            was missing, and a stronger version built from your own facts.
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-12">
          <ReportShot />
        </Reveal>

        <div className="mt-20 md:mt-28">
          <Reveal>
            <Eyebrow>The interviewer</Eyebrow>
            <h2 className={`text-4xl md:text-5xl max-w-3xl ${heading}`}>
              Harder than reading a question list.
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-4">
            <Tile
              className="md:col-span-4"
              title="Pick how tough the interviewer is"
              body="The same vague answer gets a different response depending on who is across the table. Try it."
            >
              <PersonaDemo />
            </Tile>
            <Tile
              className="md:col-span-2"
              delay={80}
              title="It reads the job post"
              body="Paste the job description and upload your resume. The interviewer drafts four or five questions from both before you start."
            />
            <Tile
              className="md:col-span-3"
              title="Drills from your weak spots"
              body="Each report ends with two or three short exercises aimed at what went wrong."
            >
              <ul className="divide-y divide-border border-y border-border text-[15px]">
                {[
                  ["60 s", "Answer with one number in it"],
                  ["90 s", "Tell the story in STAR order"],
                  ["90 s", "Pause instead of saying um"],
                ].map(([time, label]) => (
                  <li key={label} className="flex items-center gap-4 py-2.5 text-warm">
                    <span className="text-sm tabular-nums text-warm-muted w-10">{time}</span>
                    {label}
                  </li>
                ))}
              </ul>
            </Tile>
            <Tile
              className="md:col-span-3"
              delay={80}
              title="Your report can't get lost"
              body="Every turn is saved as you speak. If the tab closes mid-interview, the conversation is still there and the report is one click away."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------- */
/* Conversation practice (secondary audience)                                */
/* ------------------------------------------------------------------------- */

export function Conversation({ cta }: { cta: ReactNode }) {
  return (
    <section id="conversation" className="py-24 md:py-32 border-y border-border bg-background">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <Eyebrow>Not interviewing right now?</Eyebrow>
          <h2 className={`text-4xl md:text-5xl ${heading}`}>
            Use it to get <Em>comfortable</Em> speaking.
          </h2>
          <p className="mt-6 text-lg text-warm-muted leading-relaxed max-w-lg">
            Everyday conversation mode is a relaxed spoken chat. Your partner keeps its replies
            short so you do most of the talking, and the report covers grammar, word choice and
            pace.
          </p>
          <div className="mt-8">{cta}</div>
        </Reveal>
        <Reveal delay={120}>
          <figure className="rounded-2xl border border-border bg-card p-6 md:p-8 space-y-4 text-[15px]">
            <p className="text-warm-muted">
              You said:{" "}
              <span className="text-warm italic">
                "Yesterday I go to the market with my friend."
              </span>
            </p>
            <p className="text-warm">
              <span className="text-amber-soft font-medium">Issue: </span>past tense. "go" should be
              "went".
            </p>
            <p className="text-warm">
              <span className="text-success font-medium">Natural: </span>"Yesterday I went to the
              market with a friend."
            </p>
            <figcaption className="text-sm text-warm-muted pt-2 border-t border-border">
              Example from a conversation report.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------- */
/* Pricing                                                                   */
/* ------------------------------------------------------------------------- */

export function Pricing({ cta }: { cta: ReactNode }) {
  const list = (items: string[]) => (
    <ul className="mt-7 space-y-3">
      {items.map((text) => (
        <li key={text} className="flex gap-3 text-[15px] text-warm">
          <span className="text-success" aria-hidden="true">
            ✓
          </span>
          {text}
        </li>
      ))}
    </ul>
  );
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <Reveal>
          <Eyebrow>Pricing</Eyebrow>
          <h2 className={`text-4xl md:text-6xl ${heading}`}>
            Start free. Pay only if you need <Em>more</Em>.
          </h2>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-4">
          <Reveal>
            <div className="h-full rounded-2xl border border-border bg-card p-8">
              <h3 className="text-sm font-medium text-warm-muted">Free</h3>
              <p className="mt-3 text-5xl font-semibold tracking-tight text-warm">₹0</p>
              <p className="mt-2 text-sm text-warm-muted">A daily allowance, reset every day.</p>
              {list([
                "Every practice mode, including full mock interviews",
                "Full report with quotes, metrics and drills",
                "No daily limit if you add your own API key",
              ])}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full rounded-2xl border-2 border-primary bg-card p-8">
              <h3 className="text-sm font-medium text-primary">Premium</h3>
              <p className="mt-3 text-5xl font-semibold tracking-tight text-warm">
                ₹99 <span className="text-base font-normal text-warm-muted">for 30 days</span>
              </p>
              <p className="mt-2 text-sm text-warm-muted">
                One-time payment. It does not renew by itself.
              </p>
              {list(["Everything in Free", "No daily limit", "No API key needed"])}
            </div>
          </Reveal>
        </div>
        <div className="mt-10">{cta}</div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------- */
/* FAQ                                                                       */
/* ------------------------------------------------------------------------- */

const FAQ: [string, string][] = [
  [
    "What do I need to use it?",
    "A microphone and a current desktop browser. Chrome or Edge work best. Headphones help, because they stop the interviewer's voice from being picked up as yours.",
  ],
  [
    "Where do the questions come from?",
    "From the role you enter, the job description you paste and the resume you upload. Before the interview starts, the interviewer drafts a short question plan from those, then follows up on whatever you actually say.",
  ],
  [
    "How is the feedback different from a generic checklist?",
    "Each point is tied to a quote from your own answer. You see what you said, what was missing, and a stronger version built from your own facts.",
  ],
  [
    "What happens to my audio?",
    "Your speech is sent for transcription and the text is sent to the AI model to generate replies and the report. The recordings you can replay in the report stay in your browser's memory and are gone when you close the tab.",
  ],
  [
    "Is it only for interviews?",
    "No. Everyday conversation mode is for building spoken fluency, and there are short solo exercises for explaining technical topics, telling a story and speaking off the cuff.",
  ],
];

export function Faq() {
  return (
    <section id="faq" className="py-24 md:py-32 border-t border-border bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <Reveal>
          <h2 className={`text-4xl md:text-5xl ${heading}`}>Before you start</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-warm">
                {q}
                <span
                  className="text-warm-muted text-2xl leading-none transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] text-warm-muted leading-relaxed max-w-prose">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------- */
/* Final call to action                                                      */
/* ------------------------------------------------------------------------- */

export function FinalCta({ cta }: { cta: ReactNode }) {
  return (
    <section className="bg-primary text-primary-foreground py-24 md:py-36">
      <Reveal className="max-w-5xl mx-auto px-6 md:px-10">
        <p className="font-mono text-xs md:text-sm opacity-80 mb-6">No. 03 / Your turn</p>
        <h2 className="text-[clamp(2.6rem,7vw,6rem)] font-bold tracking-[-0.04em] leading-[0.95]">
          The first time you say it{" "}
          <em className="font-serif-display italic font-normal text-tint">shouldn't</em> be in the
          room.
        </h2>
        <p className="mt-7 text-lg md:text-xl opacity-90 max-w-xl">
          Run one mock interview now. It takes about fifteen minutes and you get the report straight
          after.
        </p>
        <div className="mt-10">{cta}</div>
      </Reveal>
    </section>
  );
}

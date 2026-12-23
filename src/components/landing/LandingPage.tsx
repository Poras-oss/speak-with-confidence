import { useRef, useState, type ReactNode } from "react";
import { Link, useLoaderData } from "@tanstack/react-router";
import { SignedIn, UserButton } from "@clerk/clerk-react";
import { APP_NAME } from "@/config/brand";
import { PILE_SIZE, WordPile, type WordPileHandle } from "./WordPile";
import { SiteLinks } from "@/components/site/SitePage";
import "./landing.css";

const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined;
const clerkEnabled = !!CLERK_KEY && !CLERK_KEY.includes("REPLACE_ME");

const NAV_LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#compare", label: "Why out loud" },
  { href: "#practice", label: "What to practice" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

function Start({
  children = "Start practicing free",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Link to="/app" className={`lp-btn ${className}`}>
      {children}
    </Link>
  );
}

export function LandingPage() {
  return (
    <div className="lp antialiased">
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Compare />
        <Situations />
        <Pricing />
        <Faq />
        <Final />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="lp-nav">
      <div className="lp-nav__row">
        <Link to="/" className="lp-display text-xl tracking-tight whitespace-nowrap">
          {APP_NAME}
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-[0.95rem]" aria-label="Page">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {clerkEnabled && (
            <SignedIn>
              <UserButton appearance={{ elements: { avatarBox: "h-8 w-8" } }} />
            </SignedIn>
          )}
          <Start className="lp-btn--sm">Start free</Start>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const pile = useRef<WordPileHandle>(null);
  const [turned, setTurned] = useState(0);
  const done = turned === PILE_SIZE;

  return (
    <section className="lp-hero" aria-label="Introduction">
      <WordPile ref={pile} onCount={setTurned} />
      <div className="lp-hero__copy">
        <h1>
          <span>Be nervous</span> <span>here first.</span>
        </h1>
        <p className="lp-lead mt-5 max-w-[46rem]">
          Practice job interviews and speaking up, out loud, with an AI that asks real{" "}
          <span className="whitespace-nowrap">follow-up</span> questions. Then see exactly what to
          say better.
        </p>
        <Start className="lp-btn--lg mt-5" />
        <div className="lp-hero__status">
          {done ? (
            <>
              <span>That's the idea. Your turn to do it out loud.</span>
              <button type="button" onClick={() => pile.current?.reset()}>
                Drop them again
              </button>
            </>
          ) : (
            <>
              {turned < 2 ? (
                <span>
                  <span className="[@media(hover:none)]:hidden">Run your cursor over</span>
                  <span className="hidden [@media(hover:none)]:inline">Tap</span> the nerves below.
                </span>
              ) : (
                <span className="tabular-nums">
                  {turned} of {PILE_SIZE} turned around.
                </span>
              )}
              <button type="button" onClick={() => pile.current?.turnAll()}>
                Turn them all
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---- How it works -------------------------------------------------------- */

/* Real captures of the app, taken with a made-up candidate. */
function Screen({
  name,
  width,
  height,
  mobile,
  alt,
}: {
  name: string;
  width: number;
  height: number;
  /** Size of the phone capture, when there is one. */
  mobile?: [width: number, height: number];
  alt: string;
}) {
  return (
    <picture className="lp-screen">
      {mobile && (
        <source
          media="(max-width: 699px)"
          srcSet={`/screens/${name}-mobile.webp`}
          width={mobile[0]}
          height={mobile[1]}
        />
      )}
      <img
        src={`/screens/${name}.webp`}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

const ROUNDS: [name: string, body: string][] = [
  ["Behavioral", "Conflict, failure, leadership and ownership stories."],
  ["Technical", "Engineering questions, with trade-offs and edge cases."],
  ["Resume deep dive", "Your own projects, and what you personally did."],
];

function HowItWorks() {
  return (
    <section id="how" className="lp-sheet">
      <div className="lp-wrap">
        <h2 className="lp-h2 max-w-[15ch]">This is what practice looks like.</h2>
        <p className="lp-lead mt-7 max-w-[42rem]">
          A spoken mock interview, start to finish. These are the app's own screens, shown with a
          made-up candidate.
        </p>

        <div className="lp-steps">
          <article className="lp-card lp-card--sun lp-step">
            <div>
              <span className="lp-step-n lp-display">1</span>
              <h3 className="lp-h3">Set up your interview</h3>
              <p className="mt-3">
                Pick a round and you can start. Add the role, the job post and your resume if you
                have them, and the questions come from those.
              </p>
              <dl className="lp-points">
                {ROUNDS.map(([name, body]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Screen
              name="setup"
              width={1680}
              height={1740}
              mobile={[780, 2000]}
              alt="Setup screen asking which interview to practise: behavioral, technical or resume deep dive, with resume deep dive picked. A row below shows the role, resume and job description already added."
            />
          </article>

          <article className="lp-card lp-card--ink">
            <span className="lp-step-n lp-display">2</span>
            <h3 className="lp-h3">Answer out loud</h3>
            <dl className="lp-points lp-points--row">
              <div>
                <dt>It asks</dt>
                <dd>You hear each question, and it stays on screen while you answer.</dd>
              </div>
              <div>
                <dt>You talk</dt>
                <dd>Speak normally and pause when you're done. Your words appear as you go.</dd>
              </div>
              <div>
                <dt>It digs</dt>
                <dd>"I looked at the logs" gets a follow-up about what you did with them.</dd>
              </div>
            </dl>
            <Screen
              name="interview"
              width={2400}
              height={1572}
              mobile={[780, 1520]}
              alt="Live interview. The interviewer's follow-up about the logs is at the top, a shape that moves with the candidate's voice is in the middle, and the candidate's words appear underneath as they speak."
            />
          </article>

          <article className="lp-card lp-card--sky lp-step lp-step--report">
            <div>
              <span className="lp-step-n lp-display">3</span>
              <h3 className="lp-h3">See what to say better</h3>
              <p className="mt-3">
                Every answer gets a score, your own words quoted back, what was missing and a
                stronger version. Your pace, pauses and filler words are measured from the
                recording.
              </p>
              <p className="mt-3 mb-8">
                Then repeat the weak spots as 90-second drills, or run the interview again.
              </p>
              <Screen
                name="speech"
                width={764}
                height={1176}
                alt="How you spoke: 156 words a minute, 14.5 filler words a minute, one long pause, 1.7 seconds to start answering, and 92% clear speech."
              />
            </div>
            <Screen
              name="report"
              width={1364}
              height={1326}
              mobile={[672, 1040]}
              alt="Report, answer by answer: the question, a score of 3 out of 10, the candidate's quote, what was missing and a stronger answer."
            />
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---- Comparison ---------------------------------------------------------- */

const COMPARE: [row: string, list: string, mirror: string, friend: string, us: string][] = [
  ["You speak out loud", "No", "Yes", "Yes", "Yes"],
  ["Asks follow-up questions", "No", "No", "Sometimes", "Yes"],
  ["Has read the job post", "No", "No", "Probably not", "Yes"],
  ["Quotes you back", "No", "No", "Only the funny bits", "Yes"],
  ["Free at 11pm the night before", "Yes", "Yes", "Ask nicely", "Yes"],
];

function Compare() {
  return (
    <section id="compare" className="lp-sheet lp-sheet--sun">
      <div className="lp-wrap">
        <h2 className="lp-h2 max-w-[14ch]">Knowing the answer isn't saying it.</h2>
        <p className="lp-lead mt-7 max-w-[38rem]">
          Nerves show up when you have to speak. Here is how the usual ways to prepare deal with
          that.
        </p>
        <div className="lp-compare">
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col">Question list</th>
                <th scope="col" className="lp-mirror">
                  The mirror
                </th>
                <th scope="col">A patient friend</th>
                <th scope="col">This app</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([row, ...cells]) => (
                <tr key={row}>
                  <th scope="row">{row}</th>
                  {cells.map((c, i) => (
                    <td
                      key={i}
                      className={i === 1 ? "lp-mirror" : undefined}
                      data-no={c === "No" ? "" : undefined}
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ---- Situations ---------------------------------------------------------- */

const SITUATIONS: [title: string, body: string][] = [
  ["A job interview", "A full round with follow-ups and an answer-by-answer report."],
  ["Everyday small talk", "A relaxed chat, with notes on grammar, word choice and pace."],
  ["Pitching an idea", "A skeptical listener who raises objections as you go."],
  ["Being put on the spot", "A random topic and sixty seconds. The easiest place to begin."],
  ["Explaining your work", "Code reviews, system design and debugging, talked through aloud."],
  ["Telling a story", "A prompt and ninety seconds to hold someone's attention."],
];

function Situations() {
  return (
    <section id="practice" className="lp-sheet">
      <div className="lp-wrap">
        <h2 className="lp-h2">What makes you nervous?</h2>
        <ul className="lp-rooms">
          {SITUATIONS.map(([title, body]) => (
            <li key={title}>
              <Link to="/app">
                <span className="lp-display">{title}</span>
                <span>{body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---- Pricing ------------------------------------------------------------- */

function Pricing() {
  const { price } = useLoaderData({ from: "/" });
  return (
    <section id="pricing" className="lp-sheet lp-sheet--sun">
      <div className="lp-wrap">
        <h2 className="lp-h2">Start for nothing.</h2>
        <div className="mt-12 grid md:grid-cols-2 gap-4">
          <article className="lp-card lp-card--paper">
            <h3 className="lp-h3">Free</h3>
            <p className="lp-display mt-5 text-7xl tracking-tight">{price.free}</p>
            <p className="mt-5">
              Every practice mode and the full report, with a daily allowance that resets every day.
              Add your own API key and the limit goes away.
            </p>
            <div className="mt-auto pt-8">
              <Start />
            </div>
          </article>
          <article className="lp-card lp-card--ink">
            <h3 className="lp-h3">Premium</h3>
            <p className="lp-display mt-5 text-7xl tracking-tight">
              {price.label} <span className="text-2xl tracking-normal">for 30 days</span>
            </p>
            <p className="mt-5">
              Everything in Free with no daily limit and no API key. You pay once, and it does not
              renew by itself.
            </p>
            <p className="mt-auto pt-8">Upgrade inside the app if you hit the daily limit.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---- FAQ ----------------------------------------------------------------- */

const FAQ: [string, string][] = [
  [
    "What do I need to get started?",
    "A microphone and a current desktop browser. Chrome or Edge work best. Headphones help, because they stop the interviewer's voice from being picked up as yours.",
  ],
  [
    "I get really anxious. Is this going to be brutal?",
    "Only if you ask for it. The Friendly interviewer is patient and gives you room to think. You can also skip interviews and begin with a one-minute topic or a relaxed conversation.",
  ],
  [
    "Where do the questions come from?",
    "From the role you enter, the job description you paste and the resume you upload. The interviewer drafts a short plan from those, then follows up on whatever you actually say.",
  ],
  [
    "Who hears my recordings?",
    "Your speech is sent for transcription, and the text is sent to the AI model to write replies and the report. The recordings you can replay stay in your browser's memory and are gone when you close the tab.",
  ],
];

function Faq() {
  return (
    <section id="faq" className="lp-sheet lp-sheet--paper">
      <div className="lp-wrap grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <h2 className="lp-h2">Before you speak</h2>
        <div className="lp-faq grid gap-3 content-start">
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M10 2v16M2 10h16" />
                </svg>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---- Close --------------------------------------------------------------- */

function Final() {
  return (
    <section className="lp-sheet lp-sheet--sky lp-final">
      <div className="lp-wrap">
        <ul className="lp-after lp-display" aria-hidden="true">
          {["articulate", "composed", "concise", "confident", "ready"].map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        <h2>Be ready there.</h2>
        <p className="lp-lead mt-8 mx-auto max-w-[32rem]">
          A short mock interview takes about ten minutes, and the report comes straight after.
        </p>
        <Start className="lp-btn--lg mt-8" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="lp-foot">
      <div className="lp-wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-[0.95rem]">
        <span className="lp-display text-lg">{APP_NAME}</span>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <SiteLinks />
        </nav>
      </div>
    </footer>
  );
}

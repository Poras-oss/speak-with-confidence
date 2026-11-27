import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { OutclassBanner } from "@/components/OutclassBanner";
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from "@/config/brand";

const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined;
const clerkEnabled = !!CLERK_KEY && !CLERK_KEY.includes("REPLACE_ME");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${APP_NAME}: spoken mock interviews for tech job-seekers` },
      {
        name: "description",
        content:
          "Practice tech interviews out loud with an AI interviewer. Questions come from your resume and the job description, the AI asks follow-up questions, and feedback quotes your own answers.",
      },
      { property: "og:title", content: `${APP_NAME}: spoken mock interviews with an AI interviewer` },
      {
        property: "og:description",
        content: APP_DESCRIPTION,
      },
    ],
  }),
  component: Landing,
});

/* ---------- Primary CTA: opens sign-in modal for guests, navigates to /app for signed-in users ---------- */
function StartCTA({
  children,
  className = "",
  size = "md",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_30px_-10px_rgba(124,58,237,0.6)]";
  const sizes = size === "lg" ? "px-8 py-4 text-base" : "px-6 py-3 text-sm";
  const cls = `${base} ${sizes} bg-[#7C3AED] hover:bg-[#6d28d9] text-white ${className}`;

  if (!clerkEnabled) {
    return (
      <Link to="/app" className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <>
      <SignedIn>
        <Link to="/app" className={cls}>
          {children}
        </Link>
      </SignedIn>
      <SignedOut>
        <SignInButton mode="modal" forceRedirectUrl="/app">
          <button className={cls}>{children}</button>
        </SignInButton>
      </SignedOut>
    </>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F0E8] font-display antialiased selection:bg-[#7C3AED]/40">
      <Nav />
      <Hero />
      <WhyOutLoud />
      <Interviewer />
      <HowItWorks />
      <Modes />
      <Feedback />
      <Faq />
      <FinalCTA />
      <OutclassBanner />
      <Footer />
    </div>
  );
}

/* ---------- Sticky Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[#080808]/80 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-[#7C3AED] text-xl">◈</span>
          <span className="text-[#F5F0E8] font-semibold tracking-tight text-lg">{APP_NAME}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-[#a0a0a0]">
          <a href="#how" className="hover:text-[#F5F0E8] transition">How it works</a>
          <a href="#modes" className="hover:text-[#F5F0E8] transition">Practice types</a>
          <a href="#science" className="hover:text-[#F5F0E8] transition">Feedback</a>
        </nav>
        <div className="flex items-center gap-2">
          {clerkEnabled && (
            <SignedIn>
              <UserButton appearance={{ elements: { avatarBox: "h-8 w-8" } }} />
            </SignedIn>
          )}
          <StartCTA>Start free</StartCTA>
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const headline = APP_TAGLINE;
  const words = headline.split(" ");
  return (
    <section className="relative overflow-hidden">
      {/* Ambient violet glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 30%, rgba(124,58,237,0.18), transparent 70%)",
        }}
      />
      {/* Subtle waveform */}
      <Waveform />

      <div className="relative max-w-5xl mx-auto px-6 md:px-10 pt-24 pb-32 md:pt-36 md:pb-44 text-center">
        <h1 className="sr-only">{APP_NAME}: voice-first AI mock interviews for tech job-seekers, plus everyday conversation practice</h1>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02] text-xs text-[#a0a0a0] mb-8 animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse-soft" />
          Voice-first mock interviews for tech roles
        </div>

        <h1 className="text-[44px] sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-[-0.02em] text-[#F5F0E8]">
          {words.map((w, i) => (
            <span
              key={i}
              className="inline-block mr-[0.25em] animate-fade-up"
              style={{ animationDelay: `${i * 80}ms`, animationFillMode: "backwards" }}
            >
              {w}
            </span>
          ))}
        </h1>

        <p
          className="mt-8 text-[17px] md:text-lg text-[#a0a0a0] leading-relaxed max-w-xl mx-auto animate-fade-up"
          style={{ animationDelay: "700ms", animationFillMode: "backwards" }}
        >
          {APP_NAME} runs a spoken mock interview in your browser. The AI interviewer builds its questions from your resume and the job description, listens to your answer, and asks follow-up questions until you give specifics. Afterwards you get feedback that quotes what you said and shows a stronger version.
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up"
          style={{ animationDelay: "850ms", animationFillMode: "backwards" }}
        >
          <StartCTA size="lg">Start a mock interview →</StartCTA>
          <a
            href="#how"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-white/15 hover:border-white/30 hover:bg-white/[0.03] text-[#F5F0E8] text-base font-medium transition"
          >
            See how it works
          </a>
        </div>

        <p
          className="mt-8 text-xs text-[#7a7a7a] animate-fade-in"
          style={{ animationDelay: "1100ms", animationFillMode: "backwards" }}
        >
          Built for tech job-seekers. Also useful for everyday conversation practice.
        </p>
      </div>
    </section>
  );
}

function Waveform() {
  // Decorative animated bars
  const bars = Array.from({ length: 60 });
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 flex items-end justify-center gap-[3px] opacity-[0.18]"
    >
      {bars.map((_, i) => (
        <span
          key={i}
          className="w-[3px] bg-gradient-to-t from-[#7C3AED] to-transparent rounded-full animate-pulse-soft"
          style={{
            height: `${20 + Math.abs(Math.sin(i * 0.5)) * 80}%`,
            animationDelay: `${i * 60}ms`,
            animationDuration: `${1800 + (i % 5) * 200}ms`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Why practice out loud ---------- */
function WhyOutLoud() {
  return (
    <section className="bg-[#111111] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="border-l-2 border-[#7C3AED] pl-6 md:pl-10">
          <p className="text-3xl md:text-5xl font-bold italic text-[#7C3AED] leading-[1.15] tracking-tight">
            Knowing the answer and saying it well are two different skills.
          </p>
        </div>
        <div className="space-y-5 text-[17px] leading-[1.9] text-[#F5F0E8]/90">
          <p>
            Most interview prep is silent. You read question lists, write notes, and rehearse in
            your head. Then a real interviewer asks you to explain one of your projects, and the
            answer comes out long, vague, or out of order.
          </p>
          <p>
            {APP_NAME} gives you the spoken part of the practice. You answer out loud, the AI
            interviewer responds to what you said, and it keeps asking until the answer has
            specifics in it.
          </p>
          <p>
            After the interview you see your own words next to a stronger version, so you know
            what to change before the next attempt.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Interviewer features ---------- */
function Interviewer() {
  const cards = [
    {
      icon: "↻",
      title: "Follow-up questions",
      body:
        "The interviewer does not move on after a vague answer. It asks follow-up questions and pushes for specifics, such as what you built, why you chose it, and what happened.",
    },
    {
      icon: "🎙",
      title: "Hands-free voice conversation",
      body:
        "You talk and the interviewer talks back. It detects when you start and stop speaking, so you do not click a button for every answer.",
    },
    {
      icon: "💬",
      title: "Grounded in your resume and the job",
      body:
        "Add your resume and the job description. The questions are based on the projects and skills you listed and on what the role asks for.",
    },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center max-w-3xl mx-auto leading-tight">
          An interviewer that listens and asks the <span className="text-[#7C3AED]">next question</span>.
        </h2>
        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <div
              key={i}
              className="group relative bg-[#161616] border border-white/5 hover:border-[#7C3AED]/50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-[#7C3AED]/10 border border-[#7C3AED]/20 flex items-center justify-center text-2xl text-[#7C3AED] mb-5">
                {c.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{c.title}</h3>
              <p className="text-[15px] text-[#a0a0a0] leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */
function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "Add your resume and the job description",
      body:
        "The interviewer uses both to decide what to ask, so the questions are about your background and the role you are applying for.",
    },
    {
      n: "02",
      title: "Talk through the interview",
      body:
        "Answer out loud. The interviewer speaks its questions, listens to your answers, and asks follow-up questions when an answer needs more detail.",
    },
    {
      n: "03",
      title: "Review what you said",
      body:
        "The feedback quotes your own answers and gives a stronger version of each. You also see your pace, filler words, and pauses.",
    },
  ];
  return (
    <section id="how" className="py-24 md:py-32 bg-[#0c0c0c] border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center max-w-3xl mx-auto leading-tight">
          Three steps from resume to feedback.
        </h2>
        <div className="mt-16 grid md:grid-cols-3 gap-10 md:gap-6">
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="text-6xl md:text-7xl font-bold text-[#7C3AED] mb-4 tracking-tight tabular-nums">
                {s.n}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{s.title}</h3>
              <p className="text-[15px] text-[#a0a0a0] leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <StartCTA size="lg">Try a mock interview</StartCTA>
        </div>
      </div>
    </section>
  );
}

/* ---------- Practice types ---------- */
function Modes() {
  const modes = [
    {
      icon: "💻",
      name: "Mock interview",
      body:
        "A spoken interview based on your resume and the job description, with follow-up questions that push for specifics.",
      badge: "For job-seekers",
    },
    {
      icon: "🎤",
      name: "Short drills",
      body:
        "Short exercises generated from the weak spots in your last interview, so you practice the parts that need work.",
      badge: "From your weak spots",
    },
    {
      icon: "🗣️",
      name: "Everyday conversation",
      body:
        "Hands-free conversation practice for people who want to speak more clearly in meetings and day-to-day conversations.",
      badge: "For everyday speaking",
    },
  ];
  return (
    <section id="modes" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight max-w-2xl leading-tight">
          Interviews first, with drills and conversation practice alongside.
        </h2>
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {modes.map((m) => (
            <div
              key={m.name}
              className="group relative bg-[#141414] border border-white/5 rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/10"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#7C3AED] to-transparent opacity-60" />
              <div className="text-3xl mb-5">{m.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{m.name}</h3>
              <p className="text-[15px] text-[#a0a0a0] leading-relaxed mb-6">{m.body}</p>
              <span className="inline-block text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#7C3AED]/10 text-[#a78bfa] border border-[#7C3AED]/20">
                {m.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Feedback ---------- */
function Feedback() {
  return (
    <section id="science" className="py-24 md:py-32 bg-[#0c0c0c] border-y border-white/5">
      <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
          Feedback that quotes <span className="text-[#7C3AED]">what you said</span>.
        </h2>
        <p className="mt-8 text-[17px] text-[#a0a0a0] leading-[1.9]">
          After the interview, {APP_NAME} goes through your answers and gives you three things:{" "}
          <span className="text-[#F5F0E8]">your own words</span>, quoted from the transcript, so the
          feedback points at a specific sentence; <span className="text-[#F5F0E8]">a stronger version</span>{" "}
          of the same answer, so you can see what a clearer one sounds like; and{" "}
          <span className="text-[#F5F0E8]">speaking metrics</span> for pace, filler words, and
          pauses.
        </p>
        <p className="mt-5 text-[17px] text-[#a0a0a0] leading-[1.9]">
          The weak spots from each interview become short drills, so the next session starts with the
          parts that need work.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            "Pace",
            "Filler words",
            "Pauses",
          ].map((s) => (
            <span
              key={s}
              className="inline-flex items-center px-4 py-2 rounded-full text-sm bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/25"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq() {
  const t = [
    {
      q: "What does the interviewer ask about?",
      a: "The questions are based on your resume and the job description you provide. The interviewer also asks follow-up questions about the answers you give.",
    },
    {
      q: "Do I have to type or press a button to answer?",
      a: "No. The interview is a hands-free voice conversation. You speak, the interviewer listens, and it replies out loud.",
    },
    {
      q: "Is it only for job interviews?",
      a: "Mock interviews for tech roles are the main use. You can also use it for everyday conversation practice if you want to speak more clearly outside of interviews.",
    },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center">
          Common questions
        </h2>
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {t.map((item) => (
            <div
              key={item.q}
              className="bg-[#141414] border border-white/5 rounded-2xl p-8 flex flex-col"
            >
              <h3 className="text-lg font-semibold text-[#F5F0E8] mb-4">{item.q}</h3>
              <p className="text-[15px] text-[#F5F0E8]/90 leading-relaxed flex-1">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 50%, rgba(124,58,237,0.22), transparent 70%)",
        }}
      />
      <div className="relative max-w-3xl mx-auto px-6 md:px-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
          Say your answers out loud before the real interview.
        </h2>
        <p className="mt-6 text-lg text-[#a0a0a0] max-w-xl mx-auto">
          Bring your resume, the job description, and a microphone. The interviewer handles the questions.
        </p>
        <div className="mt-10 flex justify-center">
          <StartCTA size="lg">Start a mock interview →</StartCTA>
        </div>
        <p className="mt-6 text-xs text-[#7a7a7a]">
          Runs in your browser. Works for everyday conversation practice too.
        </p>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#7a7a7a]">
        <div className="flex items-center gap-2">
          <span className="text-[#7C3AED]">◈</span>
          <span className="text-[#F5F0E8] font-medium">{APP_NAME}</span>
          <span className="opacity-60">Practice out loud.</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#how" className="hover:text-[#F5F0E8] transition">How it works</a>
          <a href="#modes" className="hover:text-[#F5F0E8] transition">Practice types</a>
          <a href="#science" className="hover:text-[#F5F0E8] transition">Feedback</a>
          <Link to="/blog" className="hover:text-[#F5F0E8] transition">Blog</Link>
        </div>
      </div>
    </footer>
  );
}

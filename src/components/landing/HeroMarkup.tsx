// The hero: a two-ink print in two inks on cream paper. Instead of an
// abstract visual it shows the product's whole idea on one index card: a spoken
// answer, marked up by hand the way the report marks it up. The pen marks draw
// themselves on load, and the cards drift apart as the page scrolls.
import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "./scene";

export function HeroMarkup({ cta }: { cta: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll progress through the hero, exposed to CSS as --p (0 to 1).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, el.offsetHeight)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-print relative overflow-hidden"
      aria-label="Introduction"
    >
      {/* Flat ink shapes behind everything */}
      <div className="hero-print__sun" aria-hidden="true" />
      <div className="hero-print__dots" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-12 md:pt-20 pb-20 md:pb-28 grid lg:grid-cols-[1.08fr_0.92fr] gap-14 lg:gap-10 items-center">
        {/* Copy */}
        <div>
          <p className="font-mono text-xs md:text-sm text-primary mb-6">
            No. 01 <span className="text-warm-muted">/ Mock interviews, out loud</span>
          </p>
          <h1 className="hero-print__title">
            Say it out loud <em>before</em> it counts.
          </h1>
          <p className="mt-7 text-lg md:text-xl text-warm-muted leading-relaxed max-w-xl">
            A spoken mock interview in your browser. The AI interviewer asks from your resume and
            the job post, pushes back on vague answers, then marks up exactly what you said.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            {cta}
            <a
              href="#how"
              className="text-sm font-medium text-warm underline underline-offset-4 decoration-2 decoration-tint"
            >
              See one question play out
            </a>
          </div>
          <p className="mt-6 text-sm text-warm-muted">
            Free to start. Runs in your browser, no install.
          </p>
        </div>

        {/* The marked-up answer */}
        <div
          className="hero-print__stack"
          role="img"
          aria-label="Example: an interview answer marked up with feedback"
        >
          <div className="hero-print__question">
            <span className="font-mono text-[11px] opacity-70">Q.</span>
            <p className="mt-2 text-lg md:text-xl leading-snug font-medium">
              Your resume says you cut checkout failures by 40%. What was actually breaking?
            </p>
          </div>

          <div className="hero-print__answer">
            <div className="flex items-center justify-between font-mono text-[11px] text-warm-muted mb-4">
              <span>Your answer, as spoken</span>
              <span>0:14</span>
            </div>
            <p className="text-[1.35rem] md:text-[1.6rem] leading-[1.5] tracking-[-0.01em] text-warm">
              <span className="hero-ink hero-ink--strike hero-ink--d1">Um,</span> so{" "}
              <span className="hero-ink hero-ink--strike hero-ink--d2">basically</span> the retries
              were double-charging people, and{" "}
              <span className="hero-ink hero-ink--ring">
                we kind of fixed it
                <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M6 22 C4 8, 30 3, 54 4 C80 5, 98 10, 95 22 C92 35, 62 38, 38 37 C16 36, 3 32, 8 17" />
                </svg>
              </span>{" "}
              before the release.
            </p>
            <div className="hero-print__note">
              <svg viewBox="0 0 60 44" aria-hidden="true">
                <path d="M56 40 C40 38, 22 30, 10 8" />
                <path d="M10 8 L21 12 M10 8 L9 20" />
              </svg>
              <span>
                "we"? what did <u>you</u> do,
                <br />
                and how do you know it worked?
              </span>
            </div>
          </div>

          <div className="hero-print__stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path
                  id="hero-stamp-circle"
                  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <circle cx="60" cy="60" r="57" />
              <circle cx="60" cy="60" r="31" />
              <text>
                <textPath href="#hero-stamp-circle">
                  SPOKEN, NOT TYPED · QUOTED, NOT GUESSED ·
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

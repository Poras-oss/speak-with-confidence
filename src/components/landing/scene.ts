// Scroll helpers for the landing page. Plain requestAnimationFrame,
// no animation library: everything here is a few lines of math.
import { useEffect, useRef, type RefObject } from "react";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** 0 before `a`, 1 after `b`, eased in between. */
export const ramp = (v: number, a: number, b: number) => smooth(clamp((v - a) / (b - a)));
/** 1 inside [a, b], fading over `edge` on both sides. */
export const windowed = (v: number, a: number, b: number, edge = 0.04) =>
  Math.min(ramp(v, a, a + edge), 1 - ramp(v, b - edge, b));

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Calls `onFrame(progress, seconds)` every animation frame while the section is
 * near the viewport. `progress` runs 0 to 1 across the section's scroll length
 * and is eased so fast scrolling still looks smooth.
 */
export function useScrollScene(
  ref: RefObject<HTMLElement | null>,
  onFrame: (progress: number, seconds: number) => void,
  ease = 0.12,
) {
  const frameRef = useRef(onFrame);
  frameRef.current = onFrame;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const instant = prefersReducedMotion();
    let raf = 0;
    let current = -1;
    let running = false;

    const target = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      return span > 0 ? clamp(-r.top / span) : clamp(1 - r.top / window.innerHeight);
    };
    const tick = (now: number) => {
      const t = target();
      current = current < 0 || instant ? t : current + (t - current) * ease;
      if (Math.abs(t - current) < 0.0004) current = t;
      frameRef.current(current, now / 1000);
      if (running) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(tick);
        } else if (!entry.isIntersecting) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(el);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [ref, ease]);
}

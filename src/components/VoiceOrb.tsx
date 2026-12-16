// The living shape at the centre of a spoken session. It swells and ripples with
// the user's real microphone level, and changes colour with whose turn it is.
import { useEffect, useRef } from "react";

/** "idle" is the user's colour at rest, for screens where nothing is being recorded. */
export type OrbMode = "you" | "other" | "thinking" | "paused" | "idle";

interface Props {
  mode: OrbMode;
  /** Current microphone loudness, 0 to 1. Called every frame. */
  getLevel: () => number;
  className?: string;
}

const COLOR_VAR: Record<OrbMode, string> = {
  you: "--you",
  other: "--interviewer",
  thinking: "--warm-muted",
  paused: "--warm-muted",
  idle: "--you",
};

type RGB = [number, number, number];

function parseColor(value: string): RGB {
  const hex = value.trim().replace("#", "");
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
  }
  const parts = value.match(/[\d.]+/g)?.slice(0, 3).map(Number);
  return parts?.length === 3 ? (parts as RGB) : [200, 200, 210];
}

const POINTS = 90;
// Each layer: how far out it sits, how see-through it is, and how it ripples.
const LAYERS = [
  { radius: 1.0, alpha: 0.16, wobble: 1.5, speed: 0.55, seed: 0 },
  { radius: 0.86, alpha: 0.3, wobble: 1.0, speed: -0.8, seed: 2.1 },
  { radius: 0.7, alpha: 0.92, wobble: 0.55, speed: 1.1, seed: 4.3 },
];

export function VoiceOrb({ mode, getLevel, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const getLevelRef = useRef(getLevel);
  getLevelRef.current = getLevel;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let level = 0;
    let color: RGB | null = null;
    let target: RGB = [200, 200, 210];
    let seenMode: OrbMode | null = null;
    let size = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const current = modeRef.current;
      if (current !== seenMode) {
        seenMode = current;
        target = parseColor(getComputedStyle(canvas).getPropertyValue(COLOR_VAR[current]));
        if (!color) color = [...target] as RGB;
      }
      if (!color) return;
      for (let i = 0; i < 3; i++) color[i] += (target[i] - color[i]) * 0.08;

      const t = calm ? 0 : now / 1000;
      // What drives the motion: the real mic for the user, a gentle swell otherwise.
      let drive = 0;
      if (current === "you") drive = Math.min(1, getLevelRef.current() * 1.6);
      else if (current === "other")
        drive = calm ? 0.3 : 0.3 + 0.16 * Math.sin(t * 5.1) + 0.12 * Math.sin(t * 8.7 + 1);
      else if (current === "idle") drive = calm ? 0.15 : 0.16 + 0.1 * Math.sin(t * 1.4);
      else if (current === "thinking") drive = calm ? 0.12 : 0.12 + 0.08 * Math.sin(t * 2.2);
      // Rise fast, fall slowly, so the shape feels like breath rather than a meter.
      level += (drive - level) * (drive > level ? 0.35 : 0.08);

      const c = size / 2;
      const base = size * 0.3;
      const rgb = `${color[0] | 0}, ${color[1] | 0}, ${color[2] | 0}`;
      ctx.clearRect(0, 0, size, size);

      const glowRadius = base * (1.25 + level * 0.4);
      const glow = ctx.createRadialGradient(c, c, base * 0.5, c, c, glowRadius);
      glow.addColorStop(0, `rgba(${rgb}, ${0.2 + level * 0.3})`);
      glow.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(c, c, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      for (const layer of LAYERS) {
        const r = base * layer.radius * (1 + level * 0.3);
        const amp = base * layer.wobble * (0.025 + level * 0.14);
        ctx.beginPath();
        for (let i = 0; i <= POINTS; i++) {
          const a = (i / POINTS) * Math.PI * 2;
          const ripple =
            Math.sin(a * 3 + t * layer.speed * 2 + layer.seed) * 0.5 +
            Math.sin(a * 5 - t * layer.speed * 3.1 + layer.seed * 2) * 0.3 +
            Math.sin(a * 2 + t * layer.speed * 1.3) * 0.2;
          const rr = r + ripple * amp;
          const x = c + Math.cos(a) * rr;
          const y = c + Math.sin(a) * rr;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        const alpha = current === "paused" ? layer.alpha * 0.45 : layer.alpha;
        if (layer === LAYERS[LAYERS.length - 1]) {
          // The core is lit from the upper left, so it reads as a solid, soft object.
          const core = ctx.createRadialGradient(c - r * 0.35, c - r * 0.4, r * 0.05, c, c, r * 1.15);
          core.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.85})`);
          core.addColorStop(0.45, `rgba(${rgb}, ${alpha})`);
          core.addColorStop(1, `rgba(${rgb}, ${alpha * 0.75})`);
          ctx.fillStyle = core;
        } else {
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        }
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

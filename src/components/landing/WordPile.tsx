// The word pile: a heap of interview nerves with real weight. Brush a word and
// it jumps, then slowly turns into what it becomes with practice. Words stay
// turned, so a visitor who plays with it clears the whole heap.
//
// matter-js runs the physics and is loaded on demand. React renders the pills
// once; from then on the simulation moves them directly. If the visitor prefers
// reduced motion, or the library fails to load, the same pills sit in a static
// wrapped layout and still turn on hover or tap.
import { useEffect, useImperativeHandle, useRef, type CSSProperties, type Ref } from "react";
import type { Body as MatterBody } from "matter-js";

const PAIRS: [from: string, to: string][] = [
  ["anxious", "confident"],
  ["rambling", "concise"],
  ["um, like…", "articulate"],
  ["blank mind", "clear-headed"],
  ["freezing up", "composed"],
  ["sweaty palms", "steady"],
  ["shaky voice", "calm voice"],
  ["stage fright", "stage presence"],
  ["overthinking", "in the moment"],
  ["tongue-tied", "fluent"],
  ["imposter", "qualified"],
  ["mumbling", "clear"],
  ["second-guessing", "decisive"],
  ["rushing", "well-paced"],
  ["apologetic", "assertive"],
  ["dread", "ready"],
];
const FACES = 2;
export const PILE_SIZE = PAIRS.length + FACES;

const MORPH_MS = 1500;
const STEP_MS = 1000 / 60;
/** A word that was just knocked ignores the cursor for this long. */
const COOLDOWN_MS = 550;
/** Simulated frames before one word turns by itself, as a hint. About 4 seconds. */
const DEMO_AT_STEP = 250;

export interface WordPileHandle {
  turnAll: () => void;
  reset: () => void;
}

interface Pill {
  el: HTMLElement;
  body: MatterBody;
  fromW: number;
  toW: number;
  w: number;
  turnedAt: number | null;
  hitAt: number;
}

const isTurned = (el: HTMLElement) => el.dataset.turned === "true";
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const spread = (n: number) => (Math.random() - 0.5) * 2 * n;

/** Outline of a pill centred on 0,0 and turned by `angle`. */
function capsule(w: number, h: number, angle: number) {
  const r = h / 2;
  const dx = Math.max(0, w / 2 - r);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const points: { x: number; y: number }[] = [];
  for (const side of [1, -1]) {
    for (let i = 0; i <= 7; i++) {
      const a = (i / 7) * Math.PI - Math.PI / 2 + (side === 1 ? 0 : Math.PI);
      const x = side * dx + Math.cos(a) * r;
      const y = Math.sin(a) * r;
      points.push({ x: x * cos - y * sin, y: x * sin + y * cos });
    }
  }
  return points as MatterBody["vertices"];
}

function Letters({ text, className }: { text: string; className: string }) {
  return (
    <span className={`pile-word ${className}`}>
      {Array.from(text).map((c, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
}

function Face() {
  return (
    <svg viewBox="0 0 48 48" className="pile-face">
      <g className="pile-face__eyes">
        <circle cx="16" cy="20" r="3" />
        <circle cx="32" cy="20" r="3" />
      </g>
      <path className="pile-face__worry" d="M14 34 q3.3 -6 6.6 0 t6.6 0 t6.6 0" />
      <path className="pile-face__smile" d="M13 28 q11 13 22 0" />
    </svg>
  );
}

export function WordPile({
  ref,
  onCount,
}: {
  ref?: Ref<WordPileHandle>;
  /** Called with how many words have turned so far. */
  onCount: (turned: number) => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const actions = useRef<WordPileHandle>({ turnAll: () => {}, reset: () => {} });
  const onCountRef = useRef(onCount);
  useEffect(() => {
    onCountRef.current = onCount;
  }, [onCount]);

  useImperativeHandle(
    ref,
    () => ({
      turnAll: () => actions.current.turnAll(),
      reset: () => actions.current.reset(),
    }),
    [],
  );

  useEffect(() => {
    const root = rootRef.current;
    const hero = root?.parentElement;
    if (!root || !hero) return;

    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-pill]"));
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };
    const report = () => onCountRef.current(els.filter(isTurned).length);
    const abort = new AbortController();
    const { signal } = abort;
    let cleanupPhysics = () => {};

    const startStatic = () => {
      root.dataset.mode = "static";
      const turn = (el: HTMLElement) => {
        el.dataset.turned = "true";
        report();
      };
      els.forEach((el) => {
        el.addEventListener("pointerenter", () => turn(el), { signal });
        el.addEventListener("click", () => turn(el), { signal });
      });
      actions.current = {
        turnAll: () => els.forEach(turn),
        reset: () => {
          els.forEach((el) => (el.dataset.turned = "false"));
          report();
        },
      };
    };

    const startPhysics = async () => {
      const [{ default: Matter }] = await Promise.all([
        import("matter-js"),
        // Pill widths come from the text, so wait for the font, but not for long.
        Promise.race([
          document.fonts.load("500 32px Gabarito").catch(() => null),
          new Promise((r) => setTimeout(r, 1500)),
        ]),
      ]);
      if (signal.aborted) return;
      const { Bodies, Body, Composite, Engine, Vertices } = Matter;

      root.dataset.mode = "physics";
      const engine = Engine.create({ positionIterations: 10, velocityIterations: 8 });
      let pills: Pill[] = [];
      let pillH = 0;
      let width = 0;
      let height = 0;
      let floor: MatterBody | null = null;
      const T = 400; // wall thickness, so fast pills cannot tunnel out

      const build = () => {
        Composite.clear(engine.world, false);
        width = root.clientWidth;
        height = root.clientHeight;
        pillH = els[0].offsetHeight;

        const fixed = { isStatic: true, friction: 0.7 };
        floor = Bodies.rectangle(width / 2, height + T / 2, width + T * 2, T, fixed);
        const wallH = height * 8;
        Composite.add(engine.world, [
          floor,
          Bodies.rectangle(-T / 2, height - wallH / 2, T, wallH, fixed),
          Bodies.rectangle(width + T / 2, height - wallH / 2, T, wallH, fixed),
        ]);

        const order = els.map((_, i) => i).sort(() => Math.random() - 0.5);
        pills = els.map((el, i) => {
          const words = el.querySelectorAll<HTMLElement>(".pile-word");
          const pad = pillH * 0.9;
          const fromW = words.length ? words[0].offsetWidth + pad : pillH;
          const toW = words.length ? words[1].offsetWidth + pad : pillH;
          const w = isTurned(el) ? toW : fromW;
          const body = Body.create({
            position: {
              x: clamp(width * (0.14 + 0.72 * Math.random()), w / 2 + 4, width - w / 2 - 4),
              y: -pillH - order[i] * pillH * 1.15,
            },
            vertices: capsule(w, pillH, 0),
            restitution: 0.28,
            friction: 0.35,
            frictionAir: 0.012,
            density: 0.001,
          });
          Body.setAngle(body, spread(0.5));
          el.style.width = `${w}px`;
          return { el, body, fromW, toW, w, turnedAt: null, hitAt: 0 };
        });
        Composite.add(
          engine.world,
          pills.map((p) => p.body),
        );
      };

      const knock = (p: Pill, now: number, vx = 0, power = 1) => {
        p.hitAt = now;
        const k = Math.sqrt(pillH / 72) * power;
        Body.setVelocity(p.body, {
          x: clamp(vx * 0.3, -9, 9) + spread(2.5),
          y: -(10 + Math.random() * 4) * k,
        });
        Body.setAngularVelocity(p.body, spread(0.09));
        // The neighbours feel it too.
        for (const o of pills) {
          if (o === p) continue;
          const dx = o.body.position.x - p.body.position.x;
          const dy = o.body.position.y - p.body.position.y;
          const near = 1 - Math.hypot(dx, dy) / (pillH * 3.2);
          if (near <= 0) continue;
          Body.setVelocity(o.body, {
            x: o.body.velocity.x + Math.sign(dx) * 3 * near,
            y: o.body.velocity.y - 5 * near * k,
          });
        }
      };

      const turn = (p: Pill, now: number) => {
        if (isTurned(p.el)) return;
        p.el.dataset.turned = "true";
        p.turnedAt = now;
        report();
        if (pills.every((q) => isTurned(q.el))) {
          later(() => pills.forEach((q) => knock(q, performance.now(), 0, 1.25)), MORPH_MS);
        }
      };

      /* Pointer. Samples along the path, so a fast flick cannot skip a word. */
      let touched = false;
      let last: { x: number; y: number } | null = null;
      const sweep = (e: PointerEvent) => {
        const box = root.getBoundingClientRect();
        const to = { x: e.clientX - box.left, y: e.clientY - box.top };
        const from = last ?? to;
        last = to;
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const n = Math.min(60, Math.ceil(Math.hypot(dx, dy) / 12));
        const now = performance.now();
        for (let i = 0; i <= n; i++) {
          const t = n ? i / n : 1;
          const point = { x: from.x + dx * t, y: from.y + dy * t };
          const p = pills.find((q) => Vertices.contains(q.body.vertices, point));
          if (!p || now - p.hitAt < COOLDOWN_MS) continue;
          touched = true;
          knock(p, now, dx);
          turn(p, now);
        }
      };
      hero.addEventListener("pointermove", sweep, { signal, passive: true });
      hero.addEventListener(
        "pointerdown",
        (e) => {
          last = null;
          sweep(e);
        },
        { signal, passive: true },
      );
      hero.addEventListener("pointerleave", () => (last = null), { signal });

      /* Loop, only while the hero is on screen. */
      let raf = 0;
      let prev = 0;
      let acc = 0;
      let steps = 0;
      let demo = () => {};
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        acc = Math.min(acc + (prev ? now - prev : STEP_MS), STEP_MS * 4);
        prev = now;
        while (acc >= STEP_MS) {
          acc -= STEP_MS;
          if (++steps === DEMO_AT_STEP) demo();
          for (const p of pills) {
            if (p.turnedAt !== null) {
              const t = clamp((now - p.turnedAt) / MORPH_MS, 0, 1);
              p.w = p.fromW + (p.toW - p.fromW) * ease(t);
              Body.setVertices(p.body, capsule(p.w, pillH, p.body.angle));
              p.el.style.width = `${p.w}px`;
              if (t === 1) p.turnedAt = null;
            }
            // Lean steeply tilted words back toward readable.
            const tilt = Math.sin(p.body.angle);
            const flipped = Math.cos(p.body.angle) < 0;
            const isFace = p.fromW === p.toW;
            if (isFace) {
              // Faces roll freely, so they need a steadier hand to end upright.
              const pull = flipped ? Math.sign(tilt || 1) : tilt;
              Body.setAngularVelocity(p.body, p.body.angularVelocity * 0.94 - pull * 0.012);
            } else if (flipped || Math.abs(tilt) > 0.45) {
              const push = flipped ? Math.sign(tilt || 1) : tilt;
              Body.setAngularVelocity(p.body, p.body.angularVelocity - push * 0.0022);
            }
          }
          Engine.update(engine, STEP_MS);
        }
        for (const p of pills) {
          const x = (p.body.position.x - p.w / 2).toFixed(2);
          const y = (p.body.position.y - pillH / 2).toFixed(2);
          p.el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${p.body.angle.toFixed(4)}rad)`;
        }
      };
      const io = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(raf);
        prev = 0;
        if (entry.isIntersecting) raf = requestAnimationFrame(frame);
      });

      build();
      io.observe(hero);

      // A new width needs a new heap. A new height only moves the floor.
      let resizeTimer = 0;
      const ro = new ResizeObserver(() => {
        if (root.clientWidth !== width) {
          clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(build, 180);
        } else if (root.clientHeight !== height && floor) {
          const dy = root.clientHeight - height;
          height = root.clientHeight;
          Body.setPosition(floor, { x: width / 2, y: height + T / 2 });
          if (dy < 0) pills.forEach((p) => Body.translate(p.body, { x: 0, y: dy }));
        }
      });
      ro.observe(root);

      // Show the trick once if nobody has found it yet.
      demo = () => {
        if (touched || pills.some((p) => isTurned(p.el))) return;
        const top = pills
          .filter((p) => p.fromW !== p.toW)
          .sort((a, b) => a.body.position.y - b.body.position.y)[0];
        if (!top) return;
        const now = performance.now();
        knock(top, now);
        turn(top, now);
      };

      actions.current = {
        turnAll: () => {
          pills
            .filter((p) => !isTurned(p.el))
            .sort((a, b) => a.body.position.x - b.body.position.x)
            .forEach((p, i) =>
              later(() => {
                const now = performance.now();
                knock(p, now);
                turn(p, now);
              }, i * 110),
            );
        },
        reset: () => {
          timers.forEach((id) => clearTimeout(id));
          timers.clear();
          els.forEach((el) => (el.dataset.turned = "false"));
          report();
          build();
        },
      };

      cleanupPhysics = () => {
        cancelAnimationFrame(raf);
        clearTimeout(resizeTimer);
        io.disconnect();
        ro.disconnect();
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) startStatic();
    else
      startPhysics().catch((e) => {
        console.warn("[landing] Word pile physics unavailable:", e);
        if (!signal.aborted) startStatic();
      });

    return () => {
      abort.abort();
      timers.forEach((id) => clearTimeout(id));
      cleanupPhysics();
    };
  }, []);

  return (
    <div ref={rootRef} className="pile" aria-hidden="true">
      {PAIRS.map(([from, to]) => (
        <div key={from} data-pill className="pile-pill">
          <Letters text={from} className="pile-word--from" />
          <Letters text={to} className="pile-word--to" />
        </div>
      ))}
      {Array.from({ length: FACES }, (_, i) => (
        <div key={i} data-pill className="pile-pill pile-pill--face">
          <Face />
        </div>
      ))}
    </div>
  );
}

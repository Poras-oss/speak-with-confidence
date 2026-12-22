// The live room of a spoken session, as the user sees it: the question at the top,
// a shape that moves with their voice in the middle, and their own words pouring
// out of it underneath. It shows state and reports clicks; it owns no audio.
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Check, NotebookText, Pause, Play } from "lucide-react";
import { VoiceOrb, type OrbMode } from "./VoiceOrb";
import type { VoicePhase } from "@/hooks/useVoiceSession";
import { useT } from "@/i18n";

interface Props {
  phase: VoicePhase;
  paused: boolean;
  userSpeaking: boolean;
  getLevel: () => number;
  /** What the other speaker last said, shown at the top. */
  question: string;
  otherLabel: string;
  /** The user's current answer: accurate text so far, then the live preview after it. */
  confirmedText: string;
  previewText: string;
  /** Finished answers and the words in them, for the running tally. */
  answers: number;
  words: number;
  progress?: { current: number; total: number } | null;
  /** The other speaker has wrapped up; only the report is left. */
  finished: boolean;
  time: string;
  error: string | null;
  notesLabel?: string;
  onShowNotes?: () => void;
  onFinishTurn: () => void;
  onTogglePause: () => void;
  onEnd: () => void;
}

/** Words kept on screen. When the answer outgrows this, the oldest half moves on. */
const WINDOW = 36;

const splitWords = (text: string) => text.trim().split(/\s+/).filter(Boolean);

function Word({
  text,
  delay,
  faded,
  orbRef,
}: {
  text: string;
  delay: number;
  faded: boolean;
  orbRef: RefObject<HTMLDivElement | null>;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Start each word at the centre of the orb, so it visibly comes out of it.
  useLayoutEffect(() => {
    const el = ref.current;
    const orb = orbRef.current;
    if (!el || !orb) return;
    const from = orb.getBoundingClientRect();
    const to = el.getBoundingClientRect();
    el.style.setProperty("--dx", `${from.left + from.width / 2 - (to.left + to.width / 2)}px`);
    el.style.setProperty("--dy", `${from.top + from.height / 2 - (to.top + to.height / 2)}px`);
    el.style.setProperty("--delay", `${delay}ms`);
    // Only on arrival: later changes to the word must not replay the flight.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <span ref={ref} className="stage-word" data-faded={faded || undefined}>
      {text}
    </span>
  );
}

/**
 * The user's words, each one flying out of the orb as it arrives. Place it inside
 * a `relative` box below the orb.
 */
export function WordStream({
  confirmedText,
  previewText,
  orbRef,
}: {
  /** Accurate text so far, then the live preview after it. */
  confirmedText: string;
  previewText: string;
  orbRef: RefObject<HTMLDivElement | null>;
}) {
  const t = useT();
  const all = [...splitWords(confirmedText), ...splitWords(previewText)];
  // Drop older words half a window at a time, so the lines do not shuffle on every word.
  const half = WINDOW / 2;
  const hidden = all.length > WINDOW ? Math.floor((all.length - half) / half) * half : 0;
  const visible = all.slice(hidden);

  // Words that arrive together leave the orb one after another.
  const shownRef = useRef(0);
  const firstNew = Math.min(shownRef.current, all.length);
  useEffect(() => {
    shownRef.current = all.length;
  });

  // When an answer is handed over, its words are drawn back into the orb.
  const [leaving, setLeaving] = useState<string[] | null>(null);
  const lastVisibleRef = useRef<string[]>([]);
  if (all.length > 0) lastVisibleRef.current = visible;
  const empty = all.length === 0;
  useEffect(() => {
    if (!empty || lastVisibleRef.current.length === 0) return;
    setLeaving(lastVisibleRef.current);
    lastVisibleRef.current = [];
    const timer = setTimeout(() => setLeaving(null), 500);
    return () => clearTimeout(timer);
  }, [empty]);

  return (
    <>
      <p className="stage-words text-warm" aria-label={t("What you have said in this answer")}>
        {hidden > 0 && <span className="stage-word text-warm-muted/60">…</span>}
        {visible.map((word, i) => {
          const index = hidden + i;
          return (
            <Word
              key={index}
              text={word}
              delay={Math.min(1200, Math.max(0, index - firstNew) * 45)}
              faded={index < all.length - 14}
              orbRef={orbRef}
            />
          );
        })}
      </p>
      {leaving && (
        <p className="stage-words stage-words--leaving text-warm" aria-hidden="true">
          {leaving.map((word, i) => (
            <span key={i} className="stage-word stage-word--still">
              {word}
            </span>
          ))}
        </p>
      )}
    </>
  );
}

export function SpeakingStage(props: Props) {
  const { phase, paused, finished, progress, question } = props;
  const t = useT();
  const orbRef = useRef<HTMLDivElement>(null);

  const confirmed = splitWords(props.confirmedText);
  const all = [...confirmed, ...splitWords(props.previewText)];

  const mode: OrbMode =
    paused || phase === "idle"
      ? "paused"
      : phase === "speaking"
        ? "other"
        : phase === "thinking"
          ? "thinking"
          : "you";

  const status = props.error
    ? t(props.error)
    : paused
      ? t("Paused. Nothing is being recorded.")
      : finished && phase === "listening"
        ? t("All done. Tap “See my report”.")
        : phase === "speaking"
          ? t("{name} is talking. You can jump in any time.", { name: t(props.otherLabel) })
          : phase === "thinking"
            ? t("Thinking…")
            : props.userSpeaking || all.length > 0
              ? t("Listening…")
              : t("Your turn. Just start talking.");

  const liveWords = props.words + confirmed.length;
  const canFinishTurn = !paused && phase === "listening" && (all.length > 0 || props.userSpeaking);

  return (
    <div className="stage h-dvh flex flex-col overflow-hidden select-none">
      <header className="shrink-0 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-8 pt-4 sm:pt-6">
        <div className="justify-self-start">
          {props.onShowNotes && (
            <button
              onClick={props.onShowNotes}
              className="flex items-center gap-2 text-sm text-warm-muted hover:text-warm transition px-3 py-2 rounded-full hover:bg-secondary"
            >
              <NotebookText className="w-4 h-4" />
              <span className="hidden sm:inline">{props.notesLabel ?? t("Notes")}</span>
            </button>
          )}
        </div>

        <div className="flex flex-col items-center gap-1.5">
          {progress && progress.total > 0 && (
            <div
              className="flex items-center gap-1.5"
              role="img"
              aria-label={t("Question {current} of {total}", {
                current: progress.current,
                total: progress.total,
              })}
            >
              {Array.from({ length: progress.total }, (_, i) => (
                <span
                  key={i}
                  className="stage-dot"
                  data-state={
                    finished || i + 1 < progress.current
                      ? "done"
                      : i + 1 === progress.current
                        ? "now"
                        : "todo"
                  }
                />
              ))}
            </div>
          )}
          <span className="text-xs tabular-nums text-warm-muted">{props.time}</span>
        </div>

        <button
          onClick={props.onEnd}
          className={`justify-self-end text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-full transition ${
            finished
              ? "bg-primary text-primary-foreground hover:opacity-90 stage-nudge"
              : "bg-secondary text-warm hover:bg-accent"
          }`}
        >
          {finished ? t("See my report") : t("Finish")}
        </button>
      </header>

      <main className="flex-1 min-h-0 flex flex-col items-center px-6 text-center">
        <section className="flex-1 min-h-0 w-full max-w-3xl flex flex-col justify-center py-3">
          <div className="max-h-full overflow-y-auto select-text">
            {question ? (
              <>
                <p className="text-[11px] uppercase tracking-[0.22em] text-interviewer mb-2">
                  {t(props.otherLabel)}
                </p>
                <p
                  className={`text-warm font-medium leading-snug text-balance ${
                    question.length > 240
                      ? "text-base sm:text-lg"
                      : question.length > 120
                        ? "text-lg sm:text-2xl"
                        : "text-xl sm:text-3xl"
                  }`}
                >
                  {question}
                </p>
              </>
            ) : (
              <p className="text-warm-muted text-lg">{t("Getting ready…")}</p>
            )}
          </div>
        </section>

        <div ref={orbRef} className="relative shrink-0 stage-orb">
          {/* A ring leaves the orb each time an answer is handed over. */}
          {props.answers > 0 && <span key={props.answers} className="stage-ring" />}
          <VoiceOrb mode={mode} getLevel={props.getLevel} className="w-full h-full" />
        </div>

        <p
          className={`shrink-0 h-6 text-sm ${props.error ? "text-amber-soft" : "text-warm-muted"}`}
          aria-live="polite"
        >
          {status}
        </p>

        <section className="relative flex-1 min-h-0 w-full max-w-2xl pt-3">
          <WordStream
            confirmedText={props.confirmedText}
            previewText={props.previewText}
            orbRef={orbRef}
          />
        </section>
      </main>

      <footer className="shrink-0 flex flex-col items-center gap-3 px-6 pb-5 sm:pb-7">
        <div className="flex items-center gap-3">
          <button
            onClick={props.onTogglePause}
            disabled={!paused && phase !== "listening"}
            aria-pressed={paused}
            aria-label={paused ? t("Resume") : t("Pause")}
            title={paused ? t("Resume") : t("Pause")}
            className="w-12 h-12 rounded-full bg-secondary text-warm hover:bg-accent transition flex items-center justify-center disabled:opacity-40"
          >
            {paused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
          </button>
          <button
            onClick={props.onFinishTurn}
            disabled={!canFinishTurn}
            className="h-12 px-7 rounded-full bg-you text-canvas font-semibold flex items-center gap-2 transition hover:opacity-90 disabled:opacity-30"
          >
            <Check className="w-4 h-4" strokeWidth={3} />
            {t("I'm done")}
          </button>
        </div>
        <p className="text-xs text-warm-muted">
          {liveWords > 0 ? (
            <>
              <span className="text-warm tabular-nums">{liveWords}</span>{" "}
              {liveWords === 1 ? t("word spoken") : t("words spoken")}
              {props.answers > 0 && (
                <>
                  {" · "}
                  <span className="text-warm tabular-nums">{props.answers}</span>{" "}
                  {props.answers === 1 ? t("answer given") : t("answers given")}
                </>
              )}
            </>
          ) : (
            t("Stop talking for a moment and it moves on by itself.")
          )}
        </p>
      </footer>
    </div>
  );
}

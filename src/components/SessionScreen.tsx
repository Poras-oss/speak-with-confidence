import { useCallback, useEffect, useRef, useState } from "react";
import { useTranscriber } from "@/hooks/useTranscriber";
import { Check, Mic, RefreshCw, X } from "lucide-react";
import { MicHelp } from "./MicCheck";
import { WordStream } from "./SpeakingStage";
import { VoiceOrb, type OrbMode } from "./VoiceOrb";
import type { ModeConfig } from "@/config/modes";
import { useT } from "@/i18n";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Props {
  mode: ModeConfig;
  difficultyLabel?: string;
  topicLabel?: string;
  question: string;
  questionLoading: boolean;
  questionError?: string | null;
  durationSec: number;
  onFinish: (transcript: string, durationSec: number) => void;
  onSkip: () => void;
  onExit: () => void;
}

export function SessionScreen({
  mode,
  difficultyLabel,
  topicLabel,
  question,
  questionLoading,
  questionError,
  durationSec,
  onFinish,
  onSkip,
  onExit,
}: Props) {
  const t = useT();
  const sr = useTranscriber();
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const finishedRef = useRef(false);
  const startedAtRef = useRef<number | null>(null);

  const startRecording = useCallback(() => {
    if (!started && sr.supported && question && !questionLoading) {
      setStarted(true);
      startedAtRef.current = Date.now();
      sr.start();
    }
  }, [started, sr, question, questionLoading]);

  const latestTranscriptRef = useRef("");
  const latestInterimRef = useRef("");
  const latestDurationRef = useRef(durationSec);
  
  useEffect(() => {
    latestTranscriptRef.current = sr.transcript;
    latestInterimRef.current = sr.interim;
  }, [sr.transcript, sr.interim]);

  useEffect(() => {
    latestDurationRef.current = durationSec;
  }, [durationSec]);

  const handleFinish = useCallback(async () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinishing(true);
    const elapsedSec = startedAtRef.current
      ? Math.round((Date.now() - startedAtRef.current) / 1000)
      : elapsed;
    
    let finalTxStr = "";
    try {
      finalTxStr = (await sr.stop()) || "";
    } catch {
      // ignore
    }
    
    const finalTx = finalTxStr || [latestTranscriptRef.current, latestInterimRef.current].filter(Boolean).join(" ");
    onFinish(finalTx, elapsedSec);
  }, [sr, elapsed, onFinish]);

  const handleFinishRef = useRef(handleFinish);
  useEffect(() => {
    handleFinishRef.current = handleFinish;
  }, [handleFinish]);

  const [timeUp, setTimeUp] = useState(false);

  // The microphone never started: stop the clock and let the user try again.
  useEffect(() => {
    if (!started || finishedRef.current) return;
    if (sr.error && !sr.listening && !sr.transcript && !sr.interim) {
      setStarted(false);
      setElapsed(0);
      setTimeUp(false);
      startedAtRef.current = null;
    }
  }, [started, sr.error, sr.listening, sr.transcript, sr.interim]);

  // Timer
  useEffect(() => {
    if (!started) return;
    const timer = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1;
        if (next >= latestDurationRef.current && !finishedRef.current) {
          setTimeUp(true);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started]);

  // Auto finish when time is up AND they stop speaking
  useEffect(() => {
    if (timeUp && !finishedRef.current && !sr.isVoiceActive) {
      handleFinishRef.current();
    }
  }, [timeUp, sr.isVoiceActive]);

  // Leaving while recording throws the answer away, so ask first.
  const [confirmExit, setConfirmExit] = useState(false);
  const confirmExitRef = useRef(false);
  confirmExitRef.current = confirmExit;
  const requestExit = useCallback(() => {
    if (started && !finishedRef.current) setConfirmExit(true);
    else onExit();
  }, [started, onExit]);

  // Spacebar shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // The confirmation dialog owns the keyboard while it is open.
      // (defaultPrevented: the dialog has just handled this same Escape to close itself.)
      if (confirmExitRef.current || e.defaultPrevented) return;
      if (e.code === "Space" && !finishedRef.current && started) {
        e.preventDefault();
        handleFinishRef.current();
      }
      if (e.code === "Escape") requestExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, requestExit]);

  const remaining = Math.max(0, durationSec - elapsed);
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const timeLeft = durationSec > 0 ? remaining / durationSec : 0;

  // The orb reads the microphone level every frame, without waiting for a render.
  const orbRef = useRef<HTMLDivElement>(null);
  const levelRef = useRef(0);
  levelRef.current = sr.level;
  const getLevel = useCallback(() => levelRef.current, []);

  const orbMode: OrbMode = finishing ? "thinking" : !started ? "idle" : "you";
  const wordCount = [sr.transcript, sr.interim].join(" ").trim().split(/\s+/).filter(Boolean).length;
  const downloading = sr.engine === "whisper" && sr.loadStatus?.status === "downloading";
  const status = questionLoading
    ? ""
    : finishing
      ? t("Reading your answer…")
      : !started
        ? t("Read it, take a breath, then start.")
        : downloading
          ? t("Getting speech recognition ready · {percent}%", {
              percent: Math.round((sr.loadStatus?.progress || 0) * 100),
            })
          : timeUp
            ? t("Time's up. Finish your sentence.")
            : sr.isVoiceActive || wordCount > 0
              ? t("Listening…")
              : t("Go ahead. Just start talking.");

  return (
    <div className="stage h-dvh flex flex-col overflow-hidden select-none">
      <header className="shrink-0 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-8 pt-4 sm:pt-6">
        <button
          onClick={requestExit}
          className="justify-self-start flex items-center gap-2 text-sm text-warm-muted hover:text-warm transition px-3 py-2 rounded-full hover:bg-secondary"
        >
          <X className="w-4 h-4" />
          <span className="hidden sm:inline">{t("Exit")}</span>
        </button>
        <span
          className={`text-lg font-semibold tabular-nums ${
            started && remaining <= 10 ? "text-amber-soft" : "text-warm"
          }`}
          role="timer"
          aria-label={t("{mins} minutes {secs} seconds left", { mins, secs })}
        >
          {mins}:{String(secs).padStart(2, "0")}
        </span>
        <div className="justify-self-end">
          {!started && mode.id !== "drill" && (
            <button
              onClick={onSkip}
              disabled={questionLoading}
              className="flex items-center gap-2 text-sm text-warm-muted hover:text-warm transition px-3 py-2 rounded-full hover:bg-secondary disabled:opacity-40"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">{t("New question")}</span>
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 min-h-0 flex flex-col items-center px-6 text-center">
        <section className="flex-1 min-h-0 w-full max-w-3xl flex flex-col justify-center py-3">
          <div className="max-h-full overflow-y-auto select-text">
            <p className="text-[11px] uppercase tracking-[0.22em] text-interviewer mb-2">
              {[t(mode.name), difficultyLabel && t(difficultyLabel), topicLabel && t(topicLabel)]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {questionLoading ? (
              <p className="text-warm-muted text-lg animate-pulse">{t("Finding you a question…")}</p>
            ) : questionError ? (
              <p className="text-destructive text-base">{questionError}</p>
            ) : (
              <h1
                className={`text-warm font-medium leading-snug text-balance animate-fade-up ${
                  question.length > 240
                    ? "text-base sm:text-lg"
                    : question.length > 120
                      ? "text-lg sm:text-2xl"
                      : "text-xl sm:text-3xl"
                }`}
              >
                {question}
              </h1>
            )}
          </div>
        </section>

        <div ref={orbRef} className="relative shrink-0 stage-orb">
          <VoiceOrb mode={orbMode} getLevel={getLevel} className="w-full h-full" />
          {/* The ring empties as the time runs out. */}
          {started && (
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={100 - timeLeft * 100}
                className="stage-timer"
                style={{ stroke: remaining <= 10 ? "var(--amber-soft)" : "var(--you)" }}
              />
            </svg>
          )}
        </div>

        <div className="shrink-0 min-h-6 w-full max-w-lg text-sm text-warm-muted" aria-live="polite">
          {sr.error ? <MicHelp message={sr.error} /> : status}
        </div>

        <section className="relative flex-1 min-h-0 w-full max-w-2xl pt-3">
          <WordStream confirmedText={sr.transcript} previewText={sr.interim} orbRef={orbRef} />
        </section>
      </main>

      <footer className="shrink-0 flex flex-col items-center gap-3 px-6 pb-5 sm:pb-7">
        {!started ? (
          <button
            onClick={startRecording}
            disabled={questionLoading || !question}
            className="h-14 px-9 rounded-full bg-you text-canvas text-base font-semibold flex items-center gap-2.5 transition hover:opacity-90 disabled:opacity-30"
          >
            <Mic className="w-5 h-5" />
            {t("Start talking")}
          </button>
        ) : (
          <button
            onClick={handleFinish}
            disabled={finishing}
            className="h-14 px-9 rounded-full bg-you text-canvas text-base font-semibold flex items-center gap-2.5 transition hover:opacity-90 disabled:opacity-40"
          >
            <Check className="w-5 h-5" strokeWidth={3} />
            {finishing ? t("One moment…") : t("I'm done")}
          </button>
        )}
        <p className="text-xs text-warm-muted">
          {!started ? (
            durationSec === 60 ? (
              t("You get 1 minute. The clock starts when you do.")
            ) : durationSec > 60 ? (
              t("You get {count} minutes. The clock starts when you do.", {
                count: Math.round(durationSec / 6) / 10,
              })
            ) : (
              t("You get {count} seconds. The clock starts when you do.", { count: durationSec })
            )
          ) : (
            <>
              <span className="text-warm tabular-nums">{wordCount}</span>{" "}
              {wordCount === 1 ? t("word spoken") : t("words spoken")}
            </>
          )}
        </p>
      </footer>

      <AlertDialog open={confirmExit} onOpenChange={setConfirmExit}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("Leave without feedback?")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t(
                "You're still recording. If you leave now, this answer is discarded. The timer keeps running while you decide.",
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("Keep recording")}</AlertDialogCancel>
            <AlertDialogAction onClick={onExit}>{t("Leave")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

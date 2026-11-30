import { useCallback, useEffect, useRef, useState } from "react";
import { useTranscriber } from "@/hooks/useTranscriber";
import { TranscriptionDisplay } from "./TranscriptionDisplay";
import { MicLevelMeter } from "./MicLevelMeter";
import { MicHelp } from "./MicCheck";
import type { ModeConfig } from "@/config/modes";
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
    const t = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1;
        if (next >= latestDurationRef.current && !finishedRef.current) {
          setTimeUp(true);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(t);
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

  return (
    <div className="stage min-h-screen flex flex-col">
      {/* Top — Question */}
      <div className="pt-10 pb-4 px-6 md:px-10 min-h-[26vh] flex flex-col items-center justify-center">
        <div className="flex items-center gap-2 mb-5 animate-fade-in">
          <Badge>{mode.name}</Badge>
          {difficultyLabel && <Badge>{difficultyLabel}</Badge>}
          {topicLabel && <Badge>{topicLabel}</Badge>}
          <div className="flex items-center gap-1.5 ml-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${sr.listening ? "animate-pulse-soft" : "opacity-30"}`}
              style={{ background: "var(--color-listening)" }}
            />
            <span className="text-[10px] uppercase tracking-widest text-warm-muted">
              {sr.engine === "whisper" && sr.loadStatus?.status === "downloading"
                ? `Whisper · ${Math.round((sr.loadStatus.progress || 0) * 100)}%`
                : sr.listening
                ? `Listening · ${sr.engine === "whisper" ? "Whisper" : "Browser"}`
                : "Idle"}
            </span>
          </div>
        </div>

        {questionLoading ? (
          <p className="text-warm-muted text-lg italic animate-pulse">Generating your question…</p>
        ) : questionError ? (
          <p className="text-destructive text-base text-center max-w-2xl">{questionError}</p>
        ) : (
          <h2
            className="text-center text-[26px] md:text-[32px] leading-snug font-light max-w-3xl animate-fade-up tracking-tight"
          >
            {question}
          </h2>
        )}
      </div>

      {/* Middle — Transcription */}
      <div className="flex-1 min-h-0 relative">
        <div className="absolute inset-0">
          <TranscriptionDisplay transcript={sr.transcript} interim={sr.interim} chunks={sr.chunks} listening={sr.listening} />
        </div>
        {sr.error && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[min(32rem,calc(100%-2rem))]">
            <MicHelp message={sr.error} />
          </div>
        )}
      </div>

      {/* Bottom — Controls */}
      <div className="px-6 md:px-10 pt-6 pb-8 border-t border-border/40">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-6 text-sm text-warm-muted">
            <div className="tabular-nums text-warm font-medium text-base">
              {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
            </div>
            <div className={sr.isVoiceActive ? "mic-active-pulse" : ""}>
              <MicLevelMeter level={sr.level} active={sr.isVoiceActive || sr.listening} />
            </div>
            <span className="text-xs opacity-60">Press Space to stop</span>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <button
              onClick={onSkip}
              className="text-sm text-warm-muted hover:text-warm transition px-4 py-2 rounded-lg hover:bg-accent/40"
            >
              Skip / New question
            </button>
            {!started ? (
              <div className="flex flex-col items-center gap-3 animate-fade-in">
                <span className="text-sm text-warm-muted">Click below to start your timer</span>
                <button
                  onClick={startRecording}
                  disabled={questionLoading || !question}
                  className="bg-primary text-primary-foreground px-10 py-4 rounded-xl font-semibold text-lg transition-opacity hover:opacity-90 disabled:opacity-50 disabled:hover:shadow-none"
                >
                  Begin speaking
                </button>
              </div>
            ) : (
              <button
                onClick={handleFinish}
                disabled={!started || finishing}
                className="px-8 py-3.5 rounded-xl font-medium text-base transition-all disabled:opacity-50"
                style={{
                  background: "color-mix(in oklab, var(--color-destructive) 85%, black)",
                  color: "var(--color-destructive-foreground)",
                  boxShadow: "0 0 0 1px color-mix(in oklab, var(--color-destructive) 50%, transparent), 0 8px 32px -12px color-mix(in oklab, var(--color-destructive) 60%, transparent)",
                }}
              >
                {finishing ? "FINISHING..." : timeUp ? "FINISHING SENTENCE..." : "STOP & GET FEEDBACK"}
              </button>
            )}
            <button
              onClick={requestExit}
              className="text-sm text-warm-muted hover:text-warm transition px-4 py-2 rounded-lg hover:bg-accent/40"
            >
              Exit
            </button>
          </div>
        </div>
      </div>

      <AlertDialog open={confirmExit} onOpenChange={setConfirmExit}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Leave without feedback?</AlertDialogTitle>
            <AlertDialogDescription>
              You're still recording. If you leave now, this answer is discarded. The timer keeps
              running while you decide.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep recording</AlertDialogCancel>
            <AlertDialogAction onClick={onExit}>Leave</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-md bg-secondary/80 text-warm-muted border border-border/60">
      {children}
    </span>
  );
}

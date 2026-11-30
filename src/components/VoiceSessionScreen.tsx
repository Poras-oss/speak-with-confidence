// The one screen behind every spoken, two-way mode (interview, conversation,
// developer simulation, pitch). Each mode supplies its options, scenario and
// prompts; this component owns the flow: choose -> briefing -> live room.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, AlertCircle, Loader2, Play } from "lucide-react";
import { MicLevelMeter } from "./MicLevelMeter";
import { ModeIcon } from "./ModeIcon";
import { streamChatResponse } from "@/hooks/useGroqAI";
import { useVoiceSession, type VoiceMessage } from "@/hooks/useVoiceSession";
import { useApiKey } from "@/hooks/useSessionStore";
import { reportSpeakerLabels, type ReportKind } from "@/config/prompts";
import { toTurnRecords, type TurnRecord } from "@/utils/speechMetrics";
import { saveDraft } from "@/utils/sessionDraft";
import { stripTurnTag, type TurnTag } from "@/utils/turnTag";
import { MicCheck, MicHelp } from "./MicCheck";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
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

export interface VoiceOption {
  id: string;
  name: string;
  description: string;
  aiRole: string;
  icon: string;
}

export interface Briefing {
  title: string;
  subtitle?: string;
  context: string;
  highlightLabel?: string;
  highlight?: string;
  code?: string | null;
  chipsLabel?: string;
  chips?: string[];
}

export interface VoiceSessionResult {
  kind: ReportKind;
  turns: TurnRecord[];
  /** In-memory recordings of the user's answers, in the order of user turns. */
  audioUrls: string[][];
}

interface Props<S> {
  apiKey: string;
  kind: ReportKind;
  /** Mode id used when saving progress, e.g. "interview". */
  mode: string;
  userId?: string;
  eyebrow: string;
  title: string;
  intro: { heading: string; body: string };
  options?: VoiceOption[];
  optionRoleLabel?: string;
  /** Extra setup shown above the options (for example role and job description). */
  selectionHeader?: ReactNode;
  /** Builds the scenario for the chosen option. Omit when there is nothing to generate. */
  loadScenario?: (optionId: string | null) => Promise<S>;
  staticScenario?: S;
  briefing: (scenario: S, option: VoiceOption | null) => Briefing;
  systemPrompt: (scenario: S, option: VoiceOption | null) => string;
  fallbackOpening: (scenario: S) => string;
  fallbackReply?: string;
  /** Session context shown on the report and sent to the report model. */
  sessionLabel: (scenario: S, option: VoiceOption | null) => string;
  startLabel: string;
  showTranscriptByDefault?: boolean;
  /**
   * When set, picking an option only selects it, and this button moves on. Use it
   * when the selection screen has other settings to fill in first.
   */
  continueLabel?: string;
  /**
   * Number of planned questions. When given, the other speaker is expected to tag
   * each turn ([Q2], [END]) and the screen shows progress from those tags.
   */
  plannedQuestions?: (scenario: S) => number;
  onExit: () => void;
  onFinish: (
    transcript: string,
    durationSec: number,
    label: string,
    result: VoiceSessionResult,
  ) => void;
}

const PHASE_LABEL = {
  idle: "Microphone off",
  listening: "Listening. Speak naturally, pause when you're done",
  thinking: "Thinking...",
  speaking: "Speaking. Talk to interrupt",
} as const;

const VOICE_LABEL = {
  kokoro: "Neural voice (on-device)",
  browser: "Browser voice",
  silent: "Text only (no speech output)",
} as const;

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VoiceSessionScreen<S>(props: Props<S>) {
  const { apiKey, kind, mode, userId, options, onExit, onFinish } = props;
  const labels = reportSpeakerLabels(kind);
  const needsChoice = !!options?.length;

  const [optionId, setOptionId] = useState<string | null>(null);
  const [scenario, setScenario] = useState<S | null>(props.staticScenario ?? null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [showTranscript, setShowTranscript] = useState(props.showTranscriptByDefault ?? false);
  const [showContext, setShowContext] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  // The option highlighted on the selection screen, before the user continues.
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [progress, setProgress] = useState<TurnTag>({});
  const [showQuestion, setShowQuestion] = useState(false);
  const overlayOpenRef = useRef(false);
  overlayOpenRef.current = showContext || confirmLeave;

  const option = useMemo(
    () => options?.find((o) => o.id === optionId) ?? null,
    [options, optionId],
  );
  const chatRef = useRef<HTMLDivElement>(null);
  const { apiKey: groqApiKey } = useApiKey();

  const scenarioRef = useRef<S | null>(scenario);
  scenarioRef.current = scenario;
  const propsRef = useRef(props);
  propsRef.current = props;
  const draftRef = useRef<{ id: string; label: string; startedAt: number } | null>(null);

  const streamReply = useCallback(
    (history: VoiceMessage[], signal: AbortSignal) => {
      const reply = streamChatResponse(apiKey, history, signal);
      if (!propsRef.current.plannedQuestions) return reply;
      // Progress tags are read here and removed before the text is spoken.
      return stripTurnTag(reply, (tag) => setProgress((prev) => ({ ...prev, ...tag })));
    },
    [apiKey],
  );
  const fallbackReply = useCallback((history: VoiceMessage[]) => {
    const isOpening = history.every((m) => m.role === "system");
    if (isOpening && scenarioRef.current)
      return propsRef.current.fallbackOpening(scenarioRef.current);
    return propsRef.current.fallbackReply || "I missed part of that. Could you say it again?";
  }, []);
  // Save after every turn so the conversation survives a crash or closed tab.
  const onTurn = useCallback(
    (messages: VoiceMessage[]) => {
      const draft = draftRef.current;
      if (!draft) return;
      saveDraft(
        { ...draft, kind, mode, updatedAt: Date.now(), turns: toTurnRecords(messages) },
        userId,
      );
    },
    [kind, mode, userId],
  );
  const voiceOptions = useMemo(
    () => ({ streamReply, fallbackReply, sttApiKey: groqApiKey, onTurn }),
    [streamReply, fallbackReply, groqApiKey, onTurn],
  );
  const voice = useVoiceSession(voiceOptions);
  const { messages, finishTurn } = voice;

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, voice.userDraft, voice.assistantDraft, voice.phase, showTranscript]);

  useEffect(() => {
    if (!started || voice.paused) return;
    const timer = setInterval(() => setDuration((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [started, voice.paused]);

  const choose = async (id: string | null) => {
    setOptionId(id);
    if (!props.loadScenario) return;
    setLoading(true);
    setLoadError(null);
    try {
      setScenario(await props.loadScenario(id));
    } catch (err) {
      console.error(err);
      setLoadError("Couldn't set up this session. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const begin = async () => {
    if (!scenario) return;
    const label = props.sessionLabel(scenario, option);
    draftRef.current = { id: crypto.randomUUID(), label, startedAt: Date.now() };
    const ok = await voice.start(props.systemPrompt(scenario, option));
    if (ok) {
      setDuration(0);
      setProgress({});
      setStarted(true);
    } else {
      draftRef.current = null;
    }
  };

  // Nothing has been answered, so there is nothing to report on: leave instead.
  const leaveWithoutReport = () => {
    voice.stop();
    onExit();
  };

  const end = () => {
    if (!scenario) return;
    const answered = messages.some((m) => m.role === "user");
    if (!answered && !voice.userDraft && !voice.userSpeaking) {
      setConfirmLeave(true);
      return;
    }
    const history = voice.stop();
    if (!history.some((m) => m.role === "user" && m.content.trim())) {
      onExit();
      return;
    }
    const transcript = history
      .map((m) => `${m.role === "user" ? labels.user : labels.other}: ${m.content}`)
      .join("\n\n");
    onFinish(transcript, duration, props.sessionLabel(scenario, option), {
      kind,
      turns: toTurnRecords(history),
      audioUrls: history.filter((m) => m.role === "user").map((m) => m.meta?.audioUrls ?? []),
    });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = !!target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      // A dialog or sheet is open: its own buttons own the keyboard.
      if (typing || overlayOpenRef.current) return;
      if (e.code === "Space" && started) {
        e.preventDefault();
        if (!voice.paused) finishTurn();
      }
      // Leaving mid-session is a deliberate click, never an accidental key press.
      if (e.code === "Escape" && !started) onExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, finishTurn, onExit, voice.paused]);

  const header = (onBack: () => void, eyebrow: string, heading: string) => (
    <header className="px-6 md:px-10 py-6 border-b border-border/40 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          aria-label="Back"
          className="p-2 hover:bg-accent/40 rounded-lg transition"
        >
          <ArrowLeft className="w-4 h-4 text-warm-muted" />
        </button>
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-warm-muted">{eyebrow}</span>
          <h1 className="text-xl font-medium text-warm">{heading}</h1>
        </div>
      </div>
      <button
        onClick={onExit}
        className="text-xs text-warm-muted hover:text-warm transition px-3 py-1.5 rounded-lg hover:bg-accent/40"
      >
        Exit
      </button>
    </header>
  );

  // 1. Choose what to practise.
  if (needsChoice && !optionId) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col">
        {header(onExit, props.eyebrow, props.title)}
        <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-10 flex flex-col justify-center">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl text-warm font-light mb-3">{props.intro.heading}</h2>
            <p className="text-warm-muted text-sm leading-relaxed">{props.intro.body}</p>
          </div>
          {props.selectionHeader}
          <div
            className={`grid grid-cols-1 gap-4 ${options!.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
          >
            {options!.map((o) => (
              <button
                key={o.id}
                onClick={() => (props.continueLabel ? setPickedId(o.id) : choose(o.id))}
                aria-pressed={props.continueLabel ? pickedId === o.id : undefined}
                className={`text-left bg-card hover:bg-card/80 border rounded-2xl p-6 transition-all duration-300 group hover:-translate-y-0.5 ${
                  pickedId === o.id
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border hover:border-warm/30"
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/50 flex items-center justify-center text-sm font-semibold text-warm-muted group-hover:text-warm transition-colors mb-4">
                  <ModeIcon name={o.icon} />
                </div>
                <h3 className="text-lg font-medium text-warm group-hover:text-primary transition-colors mb-2">
                  {o.name}
                </h3>
                <p className="text-[10px] text-warm-muted/50 uppercase tracking-wider mb-3">
                  {props.optionRoleLabel ?? "Role"}: {o.aiRole}
                </p>
                <p className="text-xs text-warm-muted leading-relaxed">{o.description}</p>
              </button>
            ))}
          </div>
          {props.continueLabel && (
            <div className="mt-8 flex flex-col items-center gap-2">
              <button
                onClick={() => pickedId && choose(pickedId)}
                disabled={!pickedId}
                className="px-8 py-3.5 rounded-xl font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {props.continueLabel}
              </button>
              {!pickedId && (
                <p className="text-xs text-warm-muted">Pick one of the options above to continue.</p>
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <h2 className="text-lg text-warm font-medium">Setting up your session...</h2>
        <p className="text-warm-muted text-xs mt-1">Preparing the scenario and questions.</p>
      </div>
    );
  }

  if (loadError || !scenario) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-10 h-10 text-destructive mb-4" />
        <h2 className="text-lg text-warm font-medium">Setup failed</h2>
        <p className="text-warm-muted text-xs mt-1 mb-6">{loadError || "No scenario available."}</p>
        <div className="flex gap-3">
          <button
            onClick={() => (needsChoice ? setOptionId(null) : onExit())}
            className="px-5 py-2 rounded-xl bg-secondary text-warm text-sm hover:bg-accent transition"
          >
            Go back
          </button>
          <button
            onClick={() => choose(optionId)}
            className="px-5 py-2 rounded-xl bg-primary text-primary-foreground text-sm hover:opacity-90 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const brief = props.briefing(scenario, option);

  // 2. Briefing.
  if (!started) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col">
        {header(
          () => (needsChoice ? setOptionId(null) : onExit()),
          option?.name ?? props.eyebrow,
          "Briefing",
        )}
        <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10 flex flex-col justify-center">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-warm mb-2">{brief.title}</h2>
              {brief.subtitle && <p className="text-xs text-warm-muted mb-3">{brief.subtitle}</p>}
              <p className="text-sm text-warm/90 leading-relaxed bg-accent/10 p-4 rounded-xl border border-border/30">
                {brief.context}
              </p>
            </div>
            {brief.code && (
              <pre className="stage text-xs text-warm/90 border border-border/40 rounded-xl p-4 overflow-x-auto">
                <code>{brief.code}</code>
              </pre>
            )}
            {brief.highlight && (
              <div className="border-t border-border/40 pt-6">
                <div className="text-xs font-medium text-warm-muted mb-1.5">
                  {brief.highlightLabel}
                </div>
                <p className="text-sm text-warm font-light italic">{brief.highlight}</p>
              </div>
            )}
            {!!brief.chips?.length && (
              <div className="border-t border-border/40 pt-6">
                <div className="text-xs font-medium text-warm-muted mb-3">{brief.chipsLabel}</div>
                <div className="flex flex-wrap gap-2">
                  {brief.chips.map((chip) => (
                    <span
                      key={chip}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-secondary text-warm-muted"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6">
            {voice.error ? <MicHelp message={voice.error} /> : <MicCheck />}
          </div>
          <p className="mt-6 text-center text-xs text-warm-muted">
            This is a spoken session. You answer out loud and get a reply when you pause. Headphones
            work best.
          </p>
          <div className="mt-4 flex justify-center">
            <button
              onClick={begin}
              className="px-8 py-3.5 rounded-xl font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-white" /> {props.startLabel}
            </button>
          </div>
        </main>
      </div>
    );
  }

  // 3. Live room.
  const planned = props.plannedQuestions?.(scenario) ?? 0;
  const progressLabel = progress.end
    ? "Interview finished"
    : planned > 0 && progress.question
      ? `Question ${Math.min(progress.question, planned)} of ${planned}`
      : null;
  const lastQuestion =
    voice.assistantDraft ||
    [...messages].reverse().find((m) => m.role === "assistant")?.content ||
    "";
  const turnCount =
    messages.filter((m) => m.role === "assistant").length + (voice.assistantDraft ? 1 : 0);
  const bubble = (
    role: "user" | "assistant",
    content: string,
    key: string | number,
    live = false,
  ) => (
    <div
      key={key}
      className={`flex ${role === "user" ? "justify-end" : "justify-start"} animate-fade-up`}
    >
      <div className="max-w-[85%] md:max-w-[70%]">
        <div className="text-[10px] uppercase tracking-wider text-warm-muted/50 mb-1 px-1">
          {role === "user" ? (live ? "Speaking" : labels.user) : labels.other}
        </div>
        <div
          className={`p-4 rounded-2xl text-[14px] leading-relaxed select-text ${
            role === "user"
              ? live
                ? "bg-you/10 text-you border border-you/30 rounded-tr-sm italic"
                : "bg-you/15 text-warm border border-you/30 rounded-tr-sm"
              : "bg-card text-warm border border-border rounded-tl-sm"
          }`}
        >
          {content}
        </div>
      </div>
    </div>
  );

  const contextPanel = (
    <>
      <div>
        <h3 className="text-xs uppercase tracking-wider text-warm-muted mb-2 font-medium">
          Context
        </h3>
        <p className="text-[12px] text-warm-muted/95 leading-relaxed bg-secondary p-3 rounded-lg border border-border select-text">
          {brief.context}
        </p>
      </div>
      {brief.code && (
        <pre className="text-[11px] text-warm/90 bg-background border border-border rounded-lg p-3 overflow-x-auto">
          <code>{brief.code}</code>
        </pre>
      )}
      {brief.highlight && (
        <div className="border-t border-border pt-4">
          <h3 className="text-xs uppercase tracking-wider text-warm-muted mb-2 font-medium">
            {brief.highlightLabel}
          </h3>
          <p className="text-[12px] text-warm-muted italic select-text">{brief.highlight}</p>
        </div>
      )}
      {!!brief.chips?.length && (
        <div className="border-t border-border pt-4">
          <h3 className="text-xs uppercase tracking-wider text-warm-muted mb-2 font-medium">
            {brief.chipsLabel}
          </h3>
          <div className="flex flex-wrap gap-2">
            {brief.chips.map((chip) => (
              <span
                key={chip}
                className="text-[11px] px-2.5 py-1 rounded-full bg-secondary text-warm-muted border border-border"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="stage min-h-screen flex flex-col">
      <div className="pt-6 pb-4 px-6 md:px-10 border-b border-border flex flex-wrap justify-between items-center gap-x-4 gap-y-3">
        <div className="min-w-0 basis-full sm:basis-auto sm:flex-1">
          <h2 className="text-lg font-medium text-warm truncate">{brief.title}</h2>
          <p className="text-[11px] text-warm-muted mt-0.5 truncate">
            {option?.aiRole ?? props.title}
          </p>
        </div>
        <div className="flex items-center gap-1 sm:gap-3 shrink-0 w-full sm:w-auto">
          <span className="text-xs font-mono tabular-nums text-warm-muted bg-secondary px-2.5 py-1 rounded-md border border-border">
            {progressLabel ?? `Turn ${turnCount}`} · {formatTime(duration)}
          </span>
          <button
            onClick={() => setShowTranscript((v) => !v)}
            aria-pressed={showTranscript}
            className="text-xs text-warm-muted hover:text-warm transition px-2 sm:px-3 py-2 rounded-lg hover:bg-secondary"
          >
            {showTranscript ? "Hide transcript" : "Show transcript"}
          </button>
          <button
            onClick={() => setShowContext(true)}
            className="lg:hidden text-xs text-warm-muted hover:text-warm transition px-2 sm:px-3 py-2 rounded-lg hover:bg-secondary"
          >
            {brief.code ? "Context and code" : "Context"}
          </button>
          <button
            onClick={end}
            className="ml-auto sm:ml-0 text-xs text-primary-foreground font-semibold hover:opacity-90 transition px-4 py-2 rounded-lg bg-primary"
          >
            End and get report
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          {showTranscript ? (
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6" ref={chatRef}>
              {messages.map((m, i) => bubble(m.role as "user" | "assistant", m.content, i))}
              {voice.assistantDraft && bubble("assistant", voice.assistantDraft, "assistant-live")}
              {(voice.userDraft || (voice.userSpeaking && voice.phase === "listening")) &&
                bubble("user", voice.userDraft || "...", "user-live", true)}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <div
                className={`w-40 h-40 rounded-full flex items-center justify-center transition-all duration-300 ${
                  voice.phase === "speaking"
                    ? "bg-interviewer/25 scale-105 ring-2 ring-interviewer/50"
                    : voice.phase === "thinking"
                      ? "bg-secondary animate-pulse"
                      : voice.userSpeaking
                        ? "bg-you/20 scale-95 ring-2 ring-you/40"
                        : "bg-secondary"
                }`}
                aria-hidden="true"
              >
                <div className="w-24 h-24 rounded-full bg-card border border-border flex items-center justify-center text-xs uppercase tracking-widest text-warm-muted">
                  {voice.phase === "speaking"
                    ? labels.other
                    : voice.phase === "thinking"
                      ? "..."
                      : "You"}
                </div>
              </div>
              {progress.end ? (
                <p className="mt-8 text-sm text-warm max-w-md" role="status">
                  The {labels.other.toLowerCase()} has finished. Press "End and get report" when
                  you're ready.
                </p>
              ) : (
                <p className="mt-8 text-sm text-warm-muted max-w-md">
                  No transcript on screen, like a real conversation. Everything is saved for your
                  report.
                </p>
              )}
              {lastQuestion && (
                <div className="mt-4 max-w-xl">
                  <button
                    onClick={() => setShowQuestion((v) => !v)}
                    aria-expanded={showQuestion}
                    className="text-xs text-warm-muted hover:text-warm underline underline-offset-4 decoration-border transition"
                  >
                    {showQuestion ? "Hide the question" : "Missed it? Show the last question"}
                  </button>
                  {showQuestion && (
                    <p className="mt-3 text-[15px] text-warm leading-relaxed bg-card border border-border rounded-xl p-4 text-left select-text">
                      {lastQuestion}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="px-6 md:px-8 py-5 border-t border-border bg-canvas">
            <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className={voice.userSpeaking ? "mic-active-pulse" : ""}>
                  <MicLevelMeter level={voice.level} active={voice.phase !== "idle"} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-warm-muted select-none" aria-live="polite">
                    {voice.error ||
                      (voice.paused
                        ? "Paused. Nothing is being recorded."
                        : PHASE_LABEL[voice.phase])}
                  </p>
                  <p className="text-[10px] text-warm-muted/50 select-none">
                    {VOICE_LABEL[voice.voiceEngine]}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => voice.setPaused(!voice.paused)}
                  disabled={!voice.paused && voice.phase !== "listening"}
                  aria-pressed={voice.paused}
                  className="px-4 py-2.5 rounded-xl text-xs font-medium bg-secondary text-warm hover:bg-accent transition-all disabled:opacity-40"
                >
                  {voice.paused ? "Resume" : "Pause"}
                </button>
                <button
                  onClick={finishTurn}
                  disabled={
                    voice.paused ||
                    voice.phase !== "listening" ||
                    (!voice.userDraft && !voice.userSpeaking)
                  }
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all disabled:opacity-40"
                >
                  Done answering (Space)
                </button>
              </div>
            </div>
          </div>
        </div>

        <aside className="hidden lg:flex w-80 border-l border-border flex-col bg-background overflow-y-auto p-5 space-y-5">
          {contextPanel}
        </aside>
      </div>

      {/* Below the lg breakpoint the side panel is hidden, so the same content opens as a sheet. */}
      <Sheet open={showContext} onOpenChange={setShowContext}>
        <SheetContent side="bottom" className="max-h-[80vh] overflow-y-auto space-y-5 bg-background">
          <SheetHeader>
            <SheetTitle className="text-warm">{brief.title}</SheetTitle>
            <SheetDescription className="sr-only">Session context</SheetDescription>
          </SheetHeader>
          {contextPanel}
        </SheetContent>
      </Sheet>

      <AlertDialog open={confirmLeave} onOpenChange={setConfirmLeave}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>You haven't answered yet</AlertDialogTitle>
            <AlertDialogDescription>
              There is nothing to build a report from. You can keep going, or leave this session
              without a report.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep going</AlertDialogCancel>
            <AlertDialogAction onClick={leaveWithoutReport}>Leave session</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

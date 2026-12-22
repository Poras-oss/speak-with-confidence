// The one screen behind every spoken, two-way mode (interview, conversation,
// developer simulation, pitch). Each mode supplies its options, scenario and
// prompts; this component owns the flow: choose -> briefing -> live room.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, AlertCircle, Check, Mic } from "lucide-react";
import { VoiceOrb } from "./VoiceOrb";
import { ModeIcon } from "./ModeIcon";
import { streamChatResponse } from "@/hooks/useGroqAI";
import { useVoiceSession, type VoiceMessage } from "@/hooks/useVoiceSession";
import { useApiKey } from "@/hooks/useSessionStore";
import { reportSpeakerLabels, type ReportKind } from "@/config/prompts";
import { toTurnRecords, type TurnRecord } from "@/utils/speechMetrics";
import { saveDraft } from "@/utils/sessionDraft";
import { stripTurnTag, type TurnTag } from "@/utils/turnTag";
import { MicCheck, MicHelp } from "./MicCheck";
import { SpeakingStage } from "./SpeakingStage";
import { useLiveCaption } from "@/hooks/useLiveCaption";
import { useIsMobile } from "@/hooks/use-mobile";
import { useT } from "@/i18n";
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
  /** What the session was built to test, for the report model only. */
  notes?: string;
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
  /** Extra setup shown under the options (for example role and job description). */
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
  /**
   * What the session was built to test (for example the question plan), given to
   * the report model and never shown to the user.
   */
  reportNotes?: (scenario: S, option: VoiceOption | null) => string;
  startLabel: string;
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

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VoiceSessionScreen<S>(props: Props<S>) {
  const { apiKey, kind, mode, userId, options, onExit, onFinish } = props;
  const t = useT();
  const labels = reportSpeakerLabels(kind);
  const needsChoice = !!options?.length;

  const [optionId, setOptionId] = useState<string | null>(null);
  const [scenario, setScenario] = useState<S | null>(props.staticScenario ?? null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [showContext, setShowContext] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  // The option highlighted on the selection screen, before the user continues.
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [progress, setProgress] = useState<TurnTag>({});
  const overlayOpenRef = useRef(false);
  overlayOpenRef.current = showContext || confirmLeave;

  const option = useMemo(
    () => options?.find((o) => o.id === optionId) ?? null,
    [options, optionId],
  );
  const { apiKey: groqApiKey } = useApiKey();

  const scenarioRef = useRef<S | null>(scenario);
  scenarioRef.current = scenario;
  const propsRef = useRef(props);
  propsRef.current = props;
  const draftRef = useRef<{
    id: string;
    label: string;
    startedAt: number;
    notes?: string;
  } | null>(null);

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

  // Words appear as they are spoken; the accurate text replaces them at each pause.
  const liveCaption = useLiveCaption(
    started && voice.phase === "listening" && !voice.paused,
    voice.userDraft,
  );
  const isMobile = useIsMobile();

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
      setLoadError(t("Couldn't set up this session. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const begin = async () => {
    if (!scenario) return;
    const label = props.sessionLabel(scenario, option);
    draftRef.current = {
      id: crypto.randomUUID(),
      label,
      startedAt: Date.now(),
      notes: props.reportNotes?.(scenario, option),
    };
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
      notes: props.reportNotes?.(scenario, option),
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

  const backButton = (onBack: () => void) => (
    <header className="shrink-0 px-4 sm:px-8 py-4">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-warm-muted hover:text-warm transition px-3 py-2 rounded-full hover:bg-secondary"
      >
        <ArrowLeft className="w-4 h-4" />
        {t("Back")}
      </button>
    </header>
  );

  // 1. Choose what to practise.
  if (needsChoice && !optionId) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col">
        {backButton(onExit)}
        <main className="flex-1 max-w-3xl mx-auto w-full px-5 sm:px-8 pb-14 flex flex-col [justify-content:safe_center]">
          <div className="text-center mb-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-warm-muted mb-3">
              {props.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl text-warm font-semibold tracking-tight text-balance">
              {props.intro.heading || props.title}
            </h1>
            {props.intro.body && (
              <p className="text-warm-muted text-base leading-relaxed mt-3 max-w-xl mx-auto text-balance">
                {props.intro.body}
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 gap-3">
            {options!.map((o) => {
              const picked = pickedId === o.id;
              return (
                <button
                  key={o.id}
                  onClick={() => (props.continueLabel ? setPickedId(o.id) : choose(o.id))}
                  aria-pressed={props.continueLabel ? picked : undefined}
                  className={`group text-left bg-card border rounded-3xl p-4 sm:p-5 flex items-center gap-4 transition-all duration-200 ${
                    picked
                      ? "border-primary ring-2 ring-primary/25"
                      : "border-border hover:border-primary/50 hover:-translate-y-0.5"
                  }`}
                >
                  <span
                    className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                      picked
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-warm group-hover:bg-primary group-hover:text-primary-foreground"
                    }`}
                  >
                    {picked ? <Check className="w-5 h-5" strokeWidth={2.5} /> : <ModeIcon name={o.icon} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base sm:text-lg text-warm font-semibold">
                      {t(o.name)}
                    </span>
                    <span className="block text-sm text-warm-muted leading-snug mt-0.5">
                      {t(o.description)}
                    </span>
                    <span className="block text-xs text-warm-muted/70 mt-1.5">
                      {props.optionRoleLabel ?? t("You talk to")}: {t(o.aiRole)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          {props.selectionHeader && <div className="mt-4">{props.selectionHeader}</div>}
          {props.continueLabel && (
            <div className="mt-8 flex flex-col items-center gap-2">
              <button
                onClick={() => pickedId && choose(pickedId)}
                disabled={!pickedId}
                className="h-14 px-8 rounded-full text-base font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {props.continueLabel}
              </button>
              {!pickedId && (
                <p className="text-xs text-warm-muted">{t("Pick one above to continue.")}</p>
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  if (loading) {
    return (
      <div
        className="stage min-h-dvh flex flex-col items-center justify-center p-6 text-center"
        role="status"
      >
        <VoiceOrb mode="thinking" getLevel={() => 0} className="w-44 h-44" />
        <h2 className="text-xl text-warm font-semibold">{t("Getting your session ready…")}</h2>
        <p className="text-warm-muted text-sm mt-1.5">{t("Writing the scenario and the questions.")}</p>
      </div>
    );
  }

  if (loadError || !scenario) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-10 h-10 text-destructive mb-4" />
        <h2 className="text-xl text-warm font-semibold">{t("That didn't work")}</h2>
        <p className="text-warm-muted text-sm mt-1.5 mb-6">{loadError || t("No scenario available.")}</p>
        <div className="flex gap-3">
          <button
            onClick={() => (needsChoice ? setOptionId(null) : onExit())}
            className="px-5 py-2.5 rounded-full bg-secondary text-warm text-sm hover:bg-accent transition"
          >
            {t("Go back")}
          </button>
          <button
            onClick={() => choose(optionId)}
            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition"
          >
            {t("Try again")}
          </button>
        </div>
      </div>
    );
  }

  const brief = props.briefing(scenario, option);

  // 2. Briefing: already on the stage, with the mic check as the centrepiece.
  if (!started) {
    return (
      <div className="stage min-h-dvh flex flex-col">
        {backButton(() => (needsChoice ? setOptionId(null) : onExit()))}
        <main className="flex-1 max-w-2xl mx-auto w-full px-6 pb-10 flex flex-col items-center [justify-content:safe_center] text-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-interviewer mb-3">
            {option ? t(option.name) : props.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl text-warm font-semibold tracking-tight text-balance">
            {brief.title}
          </h1>
          {brief.subtitle && <p className="text-sm text-warm-muted mt-2">{brief.subtitle}</p>}
          <p className="text-base text-warm/85 leading-relaxed mt-4 text-pretty">{brief.context}</p>

          {brief.code && (
            <pre className="w-full mt-5 text-left text-xs text-warm/90 bg-card border border-border rounded-2xl p-4 overflow-x-auto">
              <code>{brief.code}</code>
            </pre>
          )}
          {brief.highlight && (
            <div className="mt-5">
              <div className="text-xs text-warm-muted mb-1">{brief.highlightLabel}</div>
              <p className="text-base text-warm italic text-balance">{brief.highlight}</p>
            </div>
          )}
          {!!brief.chips?.length && (
            <div className="mt-5">
              <div className="text-xs text-warm-muted mb-2">{brief.chipsLabel}</div>
              <div className="flex flex-wrap justify-center gap-2">
                {brief.chips.map((chip) => (
                  <span
                    key={chip}
                    className="text-xs px-3 py-1 rounded-full bg-secondary text-warm-muted"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 w-full">
            {voice.error ? <MicHelp message={voice.error} /> : <MicCheck />}
          </div>
          <button
            onClick={begin}
            className="mt-6 h-14 px-9 rounded-full text-base font-semibold bg-you text-canvas hover:opacity-90 transition-all flex items-center gap-2.5"
          >
            <Mic className="w-5 h-5" /> {props.startLabel}
          </button>
          <p className="mt-4 text-xs text-warm-muted max-w-sm text-balance">
            {t("You talk, it listens and answers when you pause. Headphones work best.")}
          </p>
        </main>
      </div>
    );
  }

  // 3. Live room.
  const planned = props.plannedQuestions?.(scenario) ?? 0;
  const lastQuestion =
    voice.assistantDraft ||
    [...messages].reverse().find((m) => m.role === "assistant")?.content ||
    "";
  const userTurns = messages.filter((m) => m.role === "user");
  const wordsSpoken = userTurns.reduce(
    (sum, m) => sum + m.content.trim().split(/\s+/).filter(Boolean).length,
    0,
  );

  const contextPanel = (
    <>
      <div>
        <h3 className="text-xs uppercase tracking-wider text-warm-muted mb-2 font-medium">
          {t("Context")}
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
    <>
      <SpeakingStage
        phase={voice.phase}
        paused={voice.paused}
        userSpeaking={voice.userSpeaking}
        getLevel={voice.getLevel}
        question={lastQuestion}
        otherLabel={labels.other}
        confirmedText={voice.userDraft}
        previewText={liveCaption}
        answers={userTurns.length}
        words={wordsSpoken}
        progress={
          planned > 0 ? { current: Math.min(progress.question ?? 1, planned), total: planned } : null
        }
        finished={!!progress.end}
        time={formatTime(duration)}
        error={voice.error}
        notesLabel={brief.code ? t("Notes and code") : t("Notes")}
        onShowNotes={() => setShowContext(true)}
        onFinishTurn={finishTurn}
        onTogglePause={() => voice.setPaused(!voice.paused)}
        onEnd={end}
      />

      <Sheet open={showContext} onOpenChange={setShowContext}>
        <SheetContent
          side={isMobile ? "bottom" : "right"}
          className="stage max-h-dvh overflow-y-auto space-y-5 bg-background p-6 sm:max-w-md"
        >
          <SheetHeader className="p-0">
            <SheetTitle className="text-warm">{brief.title}</SheetTitle>
            <SheetDescription className="sr-only">{t("Session context")}</SheetDescription>
          </SheetHeader>
          {contextPanel}
        </SheetContent>
      </Sheet>

      <AlertDialog open={confirmLeave} onOpenChange={setConfirmLeave}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("You haven't answered yet")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t(
                "There is nothing to build a report from. You can keep going, or leave this session without a report.",
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("Keep going")}</AlertDialogCancel>
            <AlertDialogAction onClick={leaveWithoutReport}>{t("Leave session")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

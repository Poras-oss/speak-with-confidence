import { useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { HomeScreen } from "@/components/HomeScreen";
import { SessionScreen } from "@/components/SessionScreen";
import { ConversationScreen } from "@/components/ConversationScreen";
import { FeedbackScreen } from "@/components/FeedbackScreen";
import { DevSimScreen } from "@/components/DevSimScreen";
import { PitchArenaScreen } from "@/components/PitchArenaScreen";
import { InterviewPracticeScreen } from "@/components/InterviewPracticeScreen";
import { SettingsDrawer } from "@/components/SettingsDrawer";
import { HistoryDrawer } from "@/components/HistoryDrawer";
import { ProgressDrawer } from "@/components/ProgressDrawer";
import { PremiumModal } from "@/components/PremiumModal";
import type { VoiceSessionResult } from "@/components/VoiceSessionScreen";
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE } from "@/config/brand";
import { DRILL_MODE, MODES, type ModeConfig, type ModeId } from "@/config/modes";
import {
  useSettings,
  useSessions,
  useStreak,
  useResume,
  useGeminiApiKey,
  useUserProfile,
} from "@/hooks/useSessionStore";
import {
  generateText,
  generateFeedback,
  generateReport,
  LimitError,
  type Drill,
  type FeedbackPayload,
} from "@/hooks/useGroqAI";
import { loadWhisper, type WhisperLoadProgress } from "@/hooks/useWhisperSTT";
import {
  technicalQuestionPrompt,
  extemporeTopicPrompt,
  gdTopicPrompt,
  feedbackPrompt,
  storyTopicPrompt,
  reportSpeakerLabels,
  sessionReportPrompt,
} from "@/config/prompts";
import { computeMetrics, describeMetrics } from "@/utils/speechMetrics";
import { groundAnswers, reportTranscript } from "@/utils/reportEvidence";
import { clearDraft, draftToTranscript, loadDraft, type SessionDraft } from "@/utils/sessionDraft";
import { allowanceFrom, onLimitHit, useUsage } from "@/utils/usage";
import { track } from "@/utils/analytics";
import { GuestOnly, SignInTrigger } from "@/components/AuthButton";
import { PracticeLanguageNotice } from "@/components/site/PracticeLanguageNotice";
import { tx, useT } from "@/i18n";

/** Rough sense of where the user is, from the browser's time zone. No location prompt. */
function regionHint(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || undefined;
  } catch {
    return undefined;
  }
}

interface AppSearch {
  /** Id of the saved report being viewed, so a report survives refresh and Back. */
  report?: string;
}

export const Route = createFileRoute("/app")({
  validateSearch: (search: Record<string, unknown>): AppSearch => ({
    report: typeof search.report === "string" && search.report ? search.report : undefined,
  }),
  head: () => ({
    meta: [
      { title: `${APP_NAME} | Practice interviews out loud` },
      { name: "description", content: APP_DESCRIPTION },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: APP_TAGLINE },
    ],
  }),
  component: PracticeApp,
});

/**
 * "feedback" is only the wait (or failure) between a session ending and its
 * report being saved. A saved report is shown from the `report` search param.
 */
type Screen = "home" | "session" | "feedback";

/** Modes that run as a spoken, two-way session with a full report. */
const VOICE_MODES: ModeId[] = ["interview", "conversation", "devsim", "pitch"];
const isVoiceMode = (mode: ModeId | string | null) =>
  !!mode && VOICE_MODES.includes(mode as ModeId);

// Messages are kept in English in state and translated where they are shown.
const LIMIT_MESSAGE = tx("You've reached today's free limit. Upgrade or come back tomorrow.");

function PracticeApp() {
  const t = useT();
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  const { report: reportId } = Route.useSearch();
  const navigate = Route.useNavigate();

  const { geminiApiKey } = useGeminiApiKey();
  const { profile, refreshProfile, userId } = useUserProfile();
  const isPremium = !!userId && profile?.plan === "premium";
  const usage = useUsage();
  // With the user's own key nothing is metered, so an old count would only mislead.
  const allowance = geminiApiKey ? null : allowanceFrom(usage);

  const { settings, setSettings } = useSettings();
  const { sessions, addSession, clearSessions } = useSessions(userId);
  const { streak, bump } = useStreak();
  const { resume, setResume } = useResume();

  const [screen, setScreen] = useState<Screen>("home");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [progressOpen, setProgressOpen] = useState(false);
  const [premiumOpen, setPremiumOpen] = useState(false);

  const [activeMode, setActiveMode] = useState<ModeId | null>(null);
  const [question, setQuestion] = useState("");
  const [questionLoading, setQuestionLoading] = useState(false);
  const [questionError, setQuestionError] = useState<string | null>(null);
  const [drillSeconds, setDrillSeconds] = useState(90);

  // What the waiting screen shows while a report is being built.
  const [transcript, setTranscript] = useState("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  // The spoken session awaiting its report, kept so the report can be retried.
  const sessionRef = useRef<{
    durationSec: number;
    label: string;
    result: VoiceSessionResult;
  } | null>(null);
  // The single timed answer awaiting its feedback, kept for the same reason.
  const answerRef = useRef<{
    mode: ModeId;
    question: string;
    transcript: string;
    durationSec: number;
  } | null>(null);
  // Recordings live in memory only, so they belong to the session that just ended.
  const [audio, setAudio] = useState<{ id: string; urls: string[][] } | null>(null);
  // The report a drill was started from, so the drill can lead back to it.
  const [drillReturnId, setDrillReturnId] = useState<string | null>(null);

  // An earlier spoken session that ended without a report (crash, closed tab, failed report).
  const [draft, setDraft] = useState<SessionDraft | null>(null);
  useEffect(() => {
    setDraft(loadDraft());
  }, []);

  // Preload Whisper model as soon as the app mounts (when whisper engine is selected)
  const [modelStatus, setModelStatus] = useState<WhisperLoadProgress>({
    status: "idle",
    progress: 0,
    message: "",
  });
  const modelReady = modelStatus.status === "ready";

  useEffect(() => {
    if (settings.sttEngine !== "whisper") {
      // Browser STT doesn't need preloading
      setModelStatus({ status: "ready", progress: 1, message: "Browser STT" });
      return;
    }
    // Start preloading the whisper model immediately
    loadWhisper(settings.whisperModel, setModelStatus).catch((e) => {
      setModelStatus({
        status: "error",
        progress: 0,
        message: e?.message || tx("Failed to load model"),
      });
    });
  }, [settings.sttEngine, settings.whisperModel]);

  // Any refused request, including one in the middle of a spoken session, offers the upgrade.
  useEffect(
    () =>
      onLimitHit(() => {
        track("daily_limit_reached");
        setPremiumOpen(true);
      }),
    [],
  );

  const handleLimit = useCallback((e: unknown) => {
    if (!(e instanceof LimitError)) return false;
    setPremiumOpen(true);
    return true;
  }, []);

  // Once the saved report is on screen, the waiting screen behind it is finished with.
  useEffect(() => {
    if (screen === "feedback" && reportId && sessions.some((s) => s.id === reportId)) {
      setScreen("home");
      setFeedbackLoading(false);
    }
  }, [screen, reportId, sessions]);

  /** Show a saved report. Adds a history entry, so Back returns to where the user was. */
  const openReport = useCallback(
    (id: string) => {
      setHistoryOpen(false);
      void navigate({ search: { report: id } });
    },
    [navigate],
  );

  /** Drop the report from the URL without leaving a history entry behind. */
  const clearReportParam = useCallback(() => {
    void navigate({ search: {}, replace: true });
  }, [navigate]);

  const goHome = useCallback(() => {
    setScreen("home");
    setActiveMode(null);
    void navigate({ search: {} });
  }, [navigate]);

  const fetchQuestion = useCallback(
    async (mode: ModeId) => {
      setQuestionLoading(true);
      setQuestionError(null);
      setQuestion("");
      try {
        let prompt = "";
        if (mode === "technical")
          prompt = technicalQuestionPrompt(settings.difficulty, settings.domain, resume?.text);
        else if (mode === "extempore") {
          prompt = extemporeTopicPrompt(settings.extemporeInterests, regionHint());
        } else if (mode === "story") {
          prompt = storyTopicPrompt();
        } else prompt = gdTopicPrompt();
        const q = await generateText(geminiApiKey, prompt);
        if (!q) {
          setQuestionError(tx("Empty response from AI. Try again."));
          return;
        }
        setQuestion(q);
      } catch (e: any) {
        console.error("[fetchQuestion]", e?.message);
        setQuestionError(
          handleLimit(e) ? LIMIT_MESSAGE : e?.message || tx("Couldn't fetch a question. Try again."),
        );
      } finally {
        setQuestionLoading(false);
      }
    },
    [
      settings.difficulty,
      settings.domain,
      settings.extemporeInterests,
      resume?.text,
      geminiApiKey,
      handleLimit,
    ],
  );

  /** Common start for every kind of session: clean slate, session screen, no report in the URL. */
  const enterSession = useCallback(
    (mode: ModeId) => {
      track("practice_started", { mode });
      setActiveMode(mode);
      setTranscript("");
      setFeedbackError(null);
      setFeedbackLoading(false);
      sessionRef.current = null;
      answerRef.current = null;
      setScreen("session");
      clearReportParam();
    },
    [clearReportParam],
  );

  const startMode = useCallback(
    (mode: ModeId) => {
      setDrillReturnId(null);
      enterSession(mode);
      if (!isVoiceMode(mode)) fetchQuestion(mode);
    },
    [enterSession, fetchQuestion],
  );

  /** A timed answer to a known prompt: a drill, or another go at an earlier question. */
  const startFixedQuestion = useCallback(
    (mode: ModeId, prompt: string, seconds?: number) => {
      if (mode !== "drill") setDrillReturnId(null);
      enterSession(mode);
      setQuestion(prompt);
      setQuestionError(null);
      setQuestionLoading(false);
      if (seconds) setDrillSeconds(seconds);
    },
    [enterSession],
  );

  const startDrill = useCallback(
    (drill: Drill, fromReportId: string) => {
      setDrillReturnId(fromReportId);
      startFixedQuestion("drill", drill.prompt, drill.seconds);
    },
    [startFixedQuestion],
  );

  /** Builds the evidence-based report for a spoken session and saves it. */
  const buildReport = useCallback(
    async (mode: ModeId, t: string, session: NonNullable<typeof sessionRef.current>) => {
      const { result, label, durationSec } = session;
      setFeedbackError(null);
      setFeedbackLoading(true);
      try {
        const metrics = computeMetrics(result.turns);
        const fb = await generateReport(
          geminiApiKey,
          sessionReportPrompt(
            result.kind,
            label,
            // Numbered and measured reply by reply; the saved transcript stays plain.
            reportTranscript(result.turns, reportSpeakerLabels(result.kind), metrics),
            describeMetrics(metrics),
            result.notes,
          ),
        );
        const full: FeedbackPayload = {
          ...fb,
          // Feedback is shown only against words the user really said.
          answers: fb.answers && groundAnswers(fb.answers, result.turns),
          metrics,
          turns: result.turns,
        };
        const id = crypto.randomUUID();
        bump();
        addSession({
          id,
          date: Date.now(),
          mode,
          question: label,
          transcript: t,
          durationSec,
          feedback: full,
        });
        track("report_ready", { mode, duration_sec: durationSec });
        // The report exists now, so the turn-by-turn safety copy is no longer needed.
        clearDraft(userId);
        setDraft(null);
        sessionRef.current = null;
        setAudio({ id, urls: result.audioUrls });
        // The waiting screen stays up until the saved report takes over.
        openReport(id);
      } catch (e) {
        console.error("[report]", e);
        track("report_failed", { mode, reason: e instanceof LimitError ? "limit" : "error" });
        setFeedbackError(
          handleLimit(e)
            ? LIMIT_MESSAGE
            : tx(
                "We couldn't build your report this time. Your conversation is saved, so you can try again.",
              ),
        );
        setFeedbackLoading(false);
      }
    },
    [addSession, bump, geminiApiKey, handleLimit, openReport, userId],
  );

  /** Gets feedback on the pending timed answer and saves it. */
  const gradeAnswer = useCallback(async () => {
    const pending = answerRef.current;
    if (!pending) return;
    setFeedbackError(null);
    setFeedbackLoading(true);
    try {
      const fb = await generateFeedback(
        geminiApiKey,
        feedbackPrompt(
          pending.question,
          pending.transcript,
          pending.mode,
          pending.mode === "technical" ? resume?.text : undefined,
        ),
      );
      const id = crypto.randomUUID();
      bump();
      addSession({
        id,
        date: Date.now(),
        mode: pending.mode,
        question: pending.question,
        transcript: pending.transcript,
        durationSec: pending.durationSec,
        feedback: fb,
      });
      track("report_ready", { mode: pending.mode, duration_sec: pending.durationSec });
      answerRef.current = null;
      openReport(id);
    } catch (e) {
      track("report_failed", {
        mode: pending.mode,
        reason: e instanceof LimitError ? "limit" : "error",
      });
      setFeedbackError(
        handleLimit(e) ? LIMIT_MESSAGE : tx("We couldn't generate feedback this time. Try again."),
      );
      setFeedbackLoading(false);
    }
  }, [addSession, bump, geminiApiKey, handleLimit, openReport, resume?.text]);

  const finishSession = useCallback(
    async (t: string, durSec: number, label?: string, result?: VoiceSessionResult) => {
      const mode = activeMode || "extempore";
      track("practice_finished", { mode, duration_sec: durSec });
      setTranscript(t);
      setScreen("feedback");
      setFeedbackError(null);

      if (result) {
        const session = { durationSec: durSec, label: label || "", result };
        sessionRef.current = session;
        setQuestion(session.label);
        await buildReport(mode, t, session);
        return;
      }

      answerRef.current = { mode, question, transcript: t, durationSec: durSec };
      await gradeAnswer();
    },
    [question, activeMode, buildReport, gradeAnswer],
  );

  const retryFeedback = useCallback(async () => {
    if (sessionRef.current) {
      await buildReport(activeMode || "interview", transcript, sessionRef.current);
      return;
    }
    await gradeAnswer();
  }, [activeMode, transcript, buildReport, gradeAnswer]);

  /** Turn a session that ended without a report into one. */
  const recoverDraft = useCallback(() => {
    if (!draft) return;
    const labels = reportSpeakerLabels(draft.kind);
    const mode = (isVoiceMode(draft.mode) ? draft.mode : "interview") as ModeId;
    const durationSec = Math.max(0, Math.round((draft.updatedAt - draft.startedAt) / 1000));
    const t = draftToTranscript(draft, labels.user, labels.other);
    const session = {
      durationSec,
      label: draft.label,
      result: { kind: draft.kind, turns: draft.turns, audioUrls: [], notes: draft.notes },
    };
    setActiveMode(mode);
    setTranscript(t);
    setQuestion(draft.label);
    sessionRef.current = session;
    setScreen("feedback");
    clearReportParam();
    void buildReport(mode, t, session);
  }, [draft, buildReport, clearReportParam]);

  const discardDraft = useCallback(() => {
    clearDraft(userId);
    setDraft(null);
  }, [userId]);

  const skipQuestion = useCallback(() => {
    if (!activeMode || activeMode === "drill") return;
    fetchQuestion(activeMode);
  }, [activeMode, fetchQuestion]);

  /** Leaving a session or the waiting screen. A drill goes back to the report it came from. */
  const exitSession = useCallback(() => {
    if (screen === "session" && activeMode) track("practice_abandoned", { mode: activeMode });
    // A session left midway is still on disk; offer its report from the home screen.
    setDraft(loadDraft());
    setScreen("home");
    if (activeMode === "drill" && drillReturnId) {
      setActiveMode(null);
      openReport(drillReturnId);
      return;
    }
    goHome();
  }, [screen, activeMode, drillReturnId, goHome, openReport]);

  if (!hydrated) {
    return <div className="min-h-screen bg-canvas" />;
  }

  const modeCfg: ModeConfig | null =
    activeMode === "drill"
      ? DRILL_MODE
      : activeMode
        ? (MODES.find((m) => m.id === activeMode) ?? null)
        : null;

  // A saved report wins over everything except a session in progress.
  const report =
    screen !== "session" && reportId ? (sessions.find((s) => s.id === reportId) ?? null) : null;
  const reportMode = (report?.mode ?? null) as ModeId | null;
  const reportIsVoice = isVoiceMode(reportMode);
  const drillSource =
    reportMode === "drill" && drillReturnId
      ? (sessions.find((s) => s.id === drillReturnId) ?? null)
      : null;

  const showWaiting = !report && screen === "feedback";
  const showHome = !report && screen === "home";

  return (
    <>
      {showHome && (
        <PracticeLanguageNotice
          current={settings.practiceLanguage}
          onChoose={(code) => setSettings({ practiceLanguage: code })}
        />
      )}
      {showHome && (
        <HomeScreen
          onPick={startMode}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenHistory={() => setHistoryOpen(true)}
          onOpenProgress={() => setProgressOpen(true)}
          onOpenReport={openReport}
          onStartDrill={startDrill}
          streak={streak}
          sessions={sessions}
          modelReady={modelReady}
          modelStatus={modelStatus}
          draft={draft}
          onRecoverDraft={recoverDraft}
          onDiscardDraft={discardDraft}
          isPremium={isPremium}
          allowance={allowance}
          onUpgrade={() => setPremiumOpen(true)}
        />
      )}

      {screen === "session" && modeCfg && !isVoiceMode(activeMode) && (
        <SessionScreen
          mode={modeCfg}
          difficultyLabel={activeMode === "technical" ? settings.difficulty : undefined}
          topicLabel={activeMode === "technical" ? settings.domain : undefined}
          question={question}
          questionLoading={questionLoading}
          questionError={questionError ? t(questionError) : null}
          durationSec={activeMode === "drill" ? drillSeconds : settings.duration}
          onFinish={finishSession}
          onSkip={skipQuestion}
          onExit={exitSession}
        />
      )}

      {screen === "session" && activeMode === "conversation" && (
        <ConversationScreen
          apiKey={geminiApiKey}
          userId={userId}
          onExit={exitSession}
          onFinish={finishSession}
        />
      )}

      {screen === "session" && activeMode === "devsim" && (
        <DevSimScreen
          apiKey={geminiApiKey}
          userId={userId}
          difficulty={settings.difficulty}
          onExit={exitSession}
          onFinish={finishSession}
        />
      )}

      {screen === "session" && activeMode === "pitch" && (
        <PitchArenaScreen
          apiKey={geminiApiKey}
          userId={userId}
          onExit={exitSession}
          onFinish={finishSession}
        />
      )}

      {screen === "session" && activeMode === "interview" && (
        <InterviewPracticeScreen
          apiKey={geminiApiKey}
          userId={userId}
          difficulty={settings.difficulty}
          domain={settings.domain}
          onSettingsChange={setSettings}
          resume={resume}
          onResumeChange={setResume}
          onExit={exitSession}
          onFinish={finishSession}
        />
      )}

      {showWaiting && (
        <FeedbackScreen
          question={question}
          transcript={transcript}
          feedback={null}
          loading={feedbackLoading}
          error={feedbackError ? t(feedbackError) : null}
          showFillers={settings.showFillers}
          mode={activeMode || undefined}
          onRetry={retryFeedback}
          onEnd={exitSession}
        />
      )}

      {report && reportMode && (
        <FeedbackScreen
          key={report.id}
          question={report.question}
          transcript={report.transcript}
          feedback={report.feedback}
          date={report.date}
          loading={false}
          showFillers={settings.showFillers}
          mode={reportMode}
          audioUrls={audio?.id === report.id ? audio.urls : undefined}
          onEnd={goHome}
          onStartDrill={reportIsVoice ? (drill) => startDrill(drill, report.id) : undefined}
          onPracticeAgain={reportIsVoice ? () => startMode(reportMode) : undefined}
          onTryAgain={
            reportIsVoice
              ? undefined
              : () => startFixedQuestion(reportMode, report.question, undefined)
          }
          onNext={
            reportIsVoice || reportMode === "drill" ? undefined : () => startMode(reportMode)
          }
          onBackToReport={drillSource ? () => openReport(drillSource.id) : undefined}
          notice={
            <GuestOnly>
              <div className="bg-card border border-primary/40 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-warm-muted">
                  <span className="text-warm font-medium">
                    {t("This report is only saved in this browser.")}
                  </span>{" "}
                  {t("Sign in to keep it in your account and open it on any device.")}
                </p>
                <SignInTrigger className="shrink-0 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
                  {t("Sign in to save it")}
                </SignInTrigger>
              </div>
            </GuestOnly>
          }
        />
      )}

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        setSettings={setSettings}
        sessions={sessions}
        onClearSessions={clearSessions}
        signedIn={!!userId}
      />

      <HistoryDrawer
        open={historyOpen}
        sessions={sessions}
        onClose={() => setHistoryOpen(false)}
        onOpenReport={openReport}
      />

      <ProgressDrawer
        open={progressOpen}
        sessions={sessions}
        onClose={() => setProgressOpen(false)}
      />

      <PremiumModal
        open={premiumOpen}
        onClose={() => setPremiumOpen(false)}
        userId={userId}
        isPremium={isPremium}
        onVerify={async () => (await refreshProfile())?.plan === "premium"}
      />
    </>
  );
}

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
import { clearDraft, draftToTranscript, loadDraft, type SessionDraft } from "@/utils/sessionDraft";

async function getUserCountry(): Promise<string | undefined> {
  try {
    return await new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(Intl.DateTimeFormat().resolvedOptions().timeZone);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
            );
            const data = await res.json();
            resolve(
              data.countryName ||
                data.countryCode ||
                Intl.DateTimeFormat().resolvedOptions().timeZone,
            );
          } catch (e) {
            resolve(Intl.DateTimeFormat().resolvedOptions().timeZone);
          }
        },
        () => {
          resolve(Intl.DateTimeFormat().resolvedOptions().timeZone);
        },
        { timeout: 5000 },
      );
    });
  } catch (e) {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
}

export const Route = createFileRoute("/app")({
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

type Screen = "home" | "session" | "feedback";

/** Modes that run as a spoken, two-way session with a full report. */
const VOICE_MODES: ModeId[] = ["interview", "conversation", "devsim", "pitch"];
const isVoiceMode = (mode: ModeId | null) => !!mode && VOICE_MODES.includes(mode);

const LIMIT_MESSAGE = "You've reached today's free limit. Upgrade or come back tomorrow.";

function PracticeApp() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  const { geminiApiKey } = useGeminiApiKey();
  const { refreshProfile, userId } = useUserProfile();

  const { settings, setSettings } = useSettings();
  const { sessions, addSession } = useSessions(userId);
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

  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState<FeedbackPayload | null>(null);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  // The spoken session the current report is about, kept so the report can be retried.
  const sessionRef = useRef<{
    durationSec: number;
    label: string;
    result: VoiceSessionResult;
  } | null>(null);
  const [audioUrls, setAudioUrls] = useState<string[][]>([]);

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
        message: e?.message || "Failed to load model",
      });
    });
  }, [settings.sttEngine, settings.whisperModel]);

  const handleLimit = useCallback((e: unknown) => {
    if (!(e instanceof LimitError)) return false;
    setPremiumOpen(true);
    return true;
  }, []);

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
          const countryContext = await getUserCountry();
          prompt = extemporeTopicPrompt(settings.extemporeInterests, countryContext);
        } else if (mode === "story") {
          prompt = storyTopicPrompt();
        } else prompt = gdTopicPrompt();
        const q = await generateText(geminiApiKey, prompt);
        if (!q) {
          setQuestionError("Empty response from AI. Try again.");
          return;
        }
        setQuestion(q);
      } catch (e: any) {
        console.error("[fetchQuestion]", e?.message);
        setQuestionError(
          handleLimit(e) ? LIMIT_MESSAGE : e?.message || "Couldn't fetch a question. Try again.",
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

  const resetRound = useCallback(() => {
    setTranscript("");
    setFeedback(null);
    setFeedbackError(null);
    sessionRef.current = null;
    setAudioUrls([]);
  }, []);

  const startMode = useCallback(
    (mode: ModeId) => {
      setActiveMode(mode);
      resetRound();
      setScreen("session");
      if (!isVoiceMode(mode)) fetchQuestion(mode);
    },
    [fetchQuestion, resetRound],
  );

  const startDrill = useCallback(
    (drill: Drill) => {
      setActiveMode("drill");
      resetRound();
      setQuestion(drill.prompt);
      setQuestionError(null);
      setQuestionLoading(false);
      setDrillSeconds(drill.seconds);
      setScreen("session");
    },
    [resetRound],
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
          sessionReportPrompt(result.kind, label, t, describeMetrics(metrics)),
        );
        const full: FeedbackPayload = { ...fb, metrics, turns: result.turns };
        setFeedback(full);
        bump();
        addSession({
          id: crypto.randomUUID(),
          date: Date.now(),
          mode,
          question: label,
          transcript: t,
          durationSec,
          feedback: full,
        });
        // The report exists now, so the turn-by-turn safety copy is no longer needed.
        clearDraft(userId);
        setDraft(null);
      } catch (e) {
        console.error("[report]", e);
        setFeedbackError(
          handleLimit(e)
            ? LIMIT_MESSAGE
            : "We couldn't build your report this time. Your conversation is saved, so you can try again.",
        );
      } finally {
        setFeedbackLoading(false);
      }
    },
    [addSession, bump, geminiApiKey, handleLimit, userId],
  );

  const finishSession = useCallback(
    async (t: string, durSec: number, label?: string, result?: VoiceSessionResult) => {
      const mode = activeMode || "extempore";
      setTranscript(t);
      setScreen("feedback");
      setFeedback(null);
      setFeedbackError(null);

      if (result) {
        const session = { durationSec: durSec, label: label || "", result };
        sessionRef.current = session;
        setAudioUrls(result.audioUrls);
        setQuestion(session.label);
        await buildReport(mode, t, session);
        return;
      }

      setFeedbackLoading(true);
      try {
        const fb = await generateFeedback(
          geminiApiKey,
          feedbackPrompt(question, t, mode, mode === "technical" ? resume?.text : undefined),
        );
        setFeedback(fb);
        bump();
        addSession({
          id: crypto.randomUUID(),
          date: Date.now(),
          mode,
          question,
          transcript: t,
          durationSec: durSec,
          feedback: fb,
        });
      } catch (e) {
        setFeedbackError(
          handleLimit(e) ? LIMIT_MESSAGE : "We couldn't generate feedback this time. Try again.",
        );
      } finally {
        setFeedbackLoading(false);
      }
    },
    [question, activeMode, addSession, bump, buildReport, resume?.text, geminiApiKey, handleLimit],
  );

  const retryFeedback = useCallback(async () => {
    if (!activeMode) return;
    if (sessionRef.current) {
      await buildReport(activeMode, transcript, sessionRef.current);
      return;
    }
    setFeedbackError(null);
    setFeedbackLoading(true);
    try {
      const fb = await generateFeedback(
        geminiApiKey,
        feedbackPrompt(
          question,
          transcript,
          activeMode,
          activeMode === "technical" ? resume?.text : undefined,
        ),
      );
      setFeedback(fb);
    } catch (e) {
      setFeedbackError(
        handleLimit(e) ? LIMIT_MESSAGE : "Still no luck. Check your network or try again.",
      );
    } finally {
      setFeedbackLoading(false);
    }
  }, [question, transcript, activeMode, buildReport, resume?.text, geminiApiKey, handleLimit]);

  /** Turn a session that ended without a report into one. */
  const recoverDraft = useCallback(() => {
    if (!draft) return;
    const labels = reportSpeakerLabels(draft.kind);
    const mode = (VOICE_MODES.includes(draft.mode as ModeId) ? draft.mode : "interview") as ModeId;
    const durationSec = Math.max(0, Math.round((draft.updatedAt - draft.startedAt) / 1000));
    const t = draftToTranscript(draft, labels.user, labels.other);
    const session = {
      durationSec,
      label: draft.label,
      result: { kind: draft.kind, turns: draft.turns, audioUrls: [] },
    };
    setActiveMode(mode);
    setTranscript(t);
    setQuestion(draft.label);
    setFeedback(null);
    setAudioUrls([]);
    sessionRef.current = session;
    setScreen("feedback");
    void buildReport(mode, t, session);
  }, [draft, buildReport]);

  const discardDraft = useCallback(() => {
    clearDraft(userId);
    setDraft(null);
  }, [userId]);

  const tryAgain = useCallback(() => {
    resetRound();
    setScreen("session");
    // Keep same question — don't refetch
  }, [resetRound]);

  const nextQuestion = useCallback(() => {
    if (!activeMode || activeMode === "drill") {
      setScreen("home");
      setActiveMode(null);
      return;
    }
    resetRound();
    setScreen("session");
    fetchQuestion(activeMode);
  }, [activeMode, fetchQuestion, resetRound]);

  const skipQuestion = useCallback(() => {
    if (!activeMode || activeMode === "drill") return;
    fetchQuestion(activeMode);
  }, [activeMode, fetchQuestion]);

  const exitToHome = useCallback(() => {
    setScreen("home");
    setActiveMode(null);
    // A session left midway is still on disk; offer its report from the home screen.
    setDraft(loadDraft());
  }, []);

  if (!hydrated) {
    return <div className="min-h-screen bg-canvas" />;
  }

  const modeCfg: ModeConfig | null =
    activeMode === "drill"
      ? DRILL_MODE
      : activeMode
        ? (MODES.find((m) => m.id === activeMode) ?? null)
        : null;

  return (
    <>
      {screen === "home" && (
        <HomeScreen
          onPick={startMode}
          onOpenSettings={() => setSettingsOpen(true)}
          onOpenHistory={() => setHistoryOpen(true)}
          onOpenProgress={() => setProgressOpen(true)}
          streak={streak}
          totalSessions={sessions.length}
          resume={resume}
          onResumeChange={setResume}
          modelReady={modelReady}
          modelStatus={modelStatus}
          draft={draft}
          onRecoverDraft={recoverDraft}
          onDiscardDraft={discardDraft}
        />
      )}

      {screen === "session" && modeCfg && !isVoiceMode(activeMode) && (
        <SessionScreen
          mode={modeCfg}
          difficultyLabel={activeMode === "technical" ? settings.difficulty : undefined}
          topicLabel={activeMode === "technical" ? settings.domain : undefined}
          question={question}
          questionLoading={questionLoading}
          questionError={questionError}
          durationSec={activeMode === "drill" ? drillSeconds : settings.duration}
          onFinish={finishSession}
          onSkip={skipQuestion}
          onExit={exitToHome}
        />
      )}

      {screen === "session" && activeMode === "conversation" && (
        <ConversationScreen
          apiKey={geminiApiKey}
          userId={userId}
          onExit={exitToHome}
          onFinish={finishSession}
        />
      )}

      {screen === "session" && activeMode === "devsim" && (
        <DevSimScreen
          apiKey={geminiApiKey}
          userId={userId}
          difficulty={settings.difficulty}
          onExit={exitToHome}
          onFinish={finishSession}
        />
      )}

      {screen === "session" && activeMode === "pitch" && (
        <PitchArenaScreen
          apiKey={geminiApiKey}
          userId={userId}
          onExit={exitToHome}
          onFinish={finishSession}
        />
      )}

      {screen === "session" && activeMode === "interview" && (
        <InterviewPracticeScreen
          apiKey={geminiApiKey}
          userId={userId}
          difficulty={settings.difficulty}
          domain={settings.domain}
          resumeText={resume?.text}
          onExit={exitToHome}
          onFinish={finishSession}
        />
      )}

      {screen === "feedback" && (
        <FeedbackScreen
          question={question}
          transcript={transcript}
          feedback={feedback}
          loading={feedbackLoading}
          error={feedbackError}
          showFillers={settings.showFillers}
          onTryAgain={tryAgain}
          onNext={nextQuestion}
          onEnd={exitToHome}
          onRetry={retryFeedback}
          mode={activeMode || undefined}
          audioUrls={audioUrls}
          onStartDrill={startDrill}
        />
      )}

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        setSettings={setSettings}
      />

      <HistoryDrawer open={historyOpen} sessions={sessions} onClose={() => setHistoryOpen(false)} />

      <ProgressDrawer
        open={progressOpen}
        sessions={sessions}
        onClose={() => setProgressOpen(false)}
      />

      <PremiumModal
        open={premiumOpen}
        onClose={() => setPremiumOpen(false)}
        userId={userId}
        onSuccess={refreshProfile}
      />
    </>
  );
}

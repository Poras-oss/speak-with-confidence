import { useEffect, useMemo, useState } from "react";
import { MODES, type ModeConfig, type ModeId } from "@/config/modes";
import { APP_SHORT_NAME } from "@/config/brand";
import { daysUntilInterview, loadInterviewSetup } from "@/config/interview";
import type { Drill } from "@/hooks/useGroqAI";
import type { SessionRecord, StreakState } from "@/hooks/useSessionStore";
import type { WhisperLoadProgress } from "@/hooks/useWhisperSTT";
import type { SessionDraft } from "@/utils/sessionDraft";
import { recommendNext } from "@/utils/recommend";
import type { Allowance } from "@/utils/usage";
import { AuthButton } from "./AuthButton";
import { ArrowRight, BarChart3, Clock, Flame, History, Mic, Settings } from "lucide-react";
import { ModeIcon } from "./ModeIcon";
import { VoiceOrb } from "./VoiceOrb";
import { useT } from "@/i18n";

interface Props {
  onPick: (mode: ModeId) => void;
  onOpenSettings: () => void;
  onOpenHistory: () => void;
  onOpenProgress: () => void;
  onOpenReport: (id: string) => void;
  onStartDrill: (drill: Drill, reportId: string) => void;
  streak: StreakState;
  /** Newest first. */
  sessions: SessionRecord[];
  modelReady: boolean;
  modelStatus: WhisperLoadProgress;
  /** A spoken session that ended without a report. */
  draft: SessionDraft | null;
  onRecoverDraft: () => void;
  onDiscardDraft: () => void;
  isPremium: boolean;
  /** Today's free allowance, when the server has reported one. */
  allowance: Allowance | null;
  onUpgrade: () => void;
}

const byId = (ids: string[]) =>
  ids.map((id) => MODES.find((m) => m.id === id)).filter(Boolean) as ModeConfig[];

const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** A streak only counts while it is alive: practised today or yesterday. */
function liveStreak(streak: StreakState) {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  return streak.lastDay === dayKey(today) || streak.lastDay === dayKey(yesterday)
    ? streak.count
    : 0;
}

export function HomeScreen({
  onPick,
  onOpenSettings,
  onOpenHistory,
  onOpenProgress,
  onOpenReport,
  onStartDrill,
  streak,
  sessions,
  modelReady,
  modelStatus,
  draft,
  onRecoverDraft,
  onDiscardDraft,
  isPremium,
  allowance,
  onUpgrade,
}: Props) {
  const t = useT();
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  useEffect(() => {
    setDaysLeft(daysUntilInterview(loadInterviewSetup().interviewDate));
  }, []);

  const answersInDraft = draft?.turns.filter((t) => t.role === "user").length ?? 0;
  const next = useMemo(() => recommendNext(sessions), [sessions]);
  const streakDays = liveStreak(streak);

  const minutes = Math.round(sessions.reduce((sum, x) => sum + (x.durationSec || 0), 0) / 60);
  const interviewLine =
    daysLeft === null
      ? t("Talk to an interviewer that listens, asks follow-ups and tells you how you did.")
      : daysLeft === 0
        ? t("Your interview is today. One more run-through?")
        : daysLeft === 1
          ? t("{count} day until your interview. Let's get a round in.", { count: daysLeft })
          : t("{count} days until your interview. Let's get a round in.", { count: daysLeft });

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <header className="flex items-center justify-between gap-3 px-4 sm:px-8 py-4">
        <div className="text-warm-muted text-xs sm:text-sm tracking-[0.25em] uppercase">
          {APP_SHORT_NAME}
        </div>
        <nav className="flex items-center gap-1">
          {[
            { label: t("Progress"), onClick: onOpenProgress, Icon: BarChart3 },
            { label: t("History"), onClick: onOpenHistory, Icon: History },
            { label: t("Settings"), onClick: onOpenSettings, Icon: Settings },
          ].map(({ label, onClick, Icon }) => (
            <button
              key={label}
              onClick={onClick}
              aria-label={label}
              title={label}
              className="flex items-center gap-2 text-sm text-warm-muted hover:text-warm transition px-3 py-2 rounded-full hover:bg-secondary"
            >
              <Icon className="w-4 h-4" strokeWidth={1.75} />
              <span className="hidden md:inline">{label}</span>
            </button>
          ))}
          <AuthButton />
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center px-5 sm:px-8 pb-14">
        <div className="w-full max-w-3xl space-y-8">
          {/* The one thing to do */}
          <section className="flex flex-col items-center text-center animate-fade-up">
            <VoiceOrb mode="idle" getLevel={restLevel} className="w-40 h-40 sm:w-48 sm:h-48" />
            <h1 className="text-3xl sm:text-5xl text-warm font-semibold tracking-tight leading-[1.05] text-balance -mt-2">
              {sessions.length > 0 ? t("Ready for another round?") : t("Say it out loud.")}
            </h1>
            <p className="text-warm-muted text-base sm:text-lg leading-relaxed mt-3 max-w-md text-balance">
              {interviewLine}
            </p>
            <button
              onClick={() => onPick("interview")}
              disabled={!modelReady}
              className="mt-6 h-14 px-8 rounded-full bg-primary text-primary-foreground text-base font-semibold flex items-center gap-2.5 hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Mic className="w-5 h-5" />
              {t("Start a mock interview")}
            </button>

            {isPremium ? (
              <button
                onClick={onUpgrade}
                className="mt-4 text-xs text-primary hover:underline underline-offset-4"
              >
                {t("Premium · no daily limit")}
              </button>
            ) : (
              allowance && (
                <p className="mt-4 text-xs text-warm-muted" role="status">
                  <span
                    style={
                      allowance.exhausted || allowance.sessionsLeft === 0
                        ? { color: "var(--color-amber-soft)" }
                        : undefined
                    }
                  >
                    {allowance.exhausted
                      ? t("Today's free limit is reached")
                      : allowance.sessionsLeft === 0
                        ? t("Less than one free interview left today")
                        : allowance.sessionsLeft === 1
                          ? t("About {count} free interview left today", {
                              count: allowance.sessionsLeft,
                            })
                          : t("About {count} free interviews left today", {
                              count: allowance.sessionsLeft,
                            })}
                  </span>
                  {" · "}
                  <button
                    onClick={onUpgrade}
                    className="text-warm underline underline-offset-4 decoration-border hover:decoration-warm transition"
                  >
                    {t("Upgrade")}
                  </button>
                </p>
              )
            )}
          </section>

          {/* What the user has already earned: real counts only */}
          {sessions.length > 0 && (
            <section className="grid grid-cols-3 gap-3 animate-fade-up" aria-label={t("Your practice so far")}>
              <Stat Icon={Flame} value={streakDays} label={streakDays === 1 ? t("day in a row") : t("days in a row")} lit={streakDays > 0} />
              <Stat Icon={Mic} value={sessions.length} label={sessions.length === 1 ? t("session done") : t("sessions done")} />
              <Stat Icon={Clock} value={minutes} label={minutes === 1 ? t("minute practised") : t("minutes practised")} />
            </section>
          )}

          {draft && (
            <div
              role="status"
              className="bg-card border border-primary/40 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in"
            >
              <div>
                <div className="text-warm font-medium">{t("You have a session without a report")}</div>
                <p className="text-sm text-warm-muted mt-0.5">
                  {answersInDraft === 1
                    ? t("{count} answer saved from {date}.", {
                        count: answersInDraft,
                        date: new Date(draft.updatedAt).toLocaleString(),
                      })
                    : t("{count} answers saved from {date}.", {
                        count: answersInDraft,
                        date: new Date(draft.updatedAt).toLocaleString(),
                      })}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={onDiscardDraft}
                  className="px-4 py-2.5 rounded-full text-sm text-warm-muted hover:text-warm hover:bg-secondary transition"
                >
                  {t("Discard")}
                </button>
                <button
                  onClick={onRecoverDraft}
                  className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition"
                >
                  {t("Get the report")}
                </button>
              </div>
            </div>
          )}

          {/* What to do next, from recent reports */}
          {next && (
            <section className="bg-card border border-border rounded-3xl p-6 animate-fade-up">
              <h2 className="text-[11px] uppercase tracking-[0.22em] text-warm-muted mb-2">
                {t("Work on this next")}
              </h2>
              <p className="text-lg text-warm leading-snug">
                <span className="font-semibold" style={{ color: "var(--color-amber-soft)" }}>
                  {next.area}
                </span>{" "}
                <span className="text-warm-muted text-sm tabular-nums">
                  {next.sessionCount === 1
                    ? t("{score}/10 over your last {count} session", {
                        score: next.score,
                        count: next.sessionCount,
                      })
                    : t("{score}/10 over your last {count} sessions", {
                        score: next.score,
                        count: next.sessionCount,
                      })}
                </span>
              </p>
              {next.drill && (
                <p className="text-sm text-warm-muted mt-1.5 leading-relaxed">
                  {t("{seconds}-second drill: {prompt}", {
                    seconds: next.drill.drill.seconds,
                    prompt: next.drill.drill.prompt,
                  })}
                </p>
              )}
              <div className="flex flex-wrap gap-2 mt-4">
                {next.drill && (
                  <button
                    onClick={() => onStartDrill(next.drill!.drill, next.drill!.reportId)}
                    disabled={!modelReady}
                    className="px-5 py-2.5 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition disabled:opacity-50"
                  >
                    {t("Do the drill")}
                  </button>
                )}
                <button
                  onClick={() => onOpenReport(next.latestReportId)}
                  className="px-5 py-2.5 rounded-full text-sm bg-secondary text-warm hover:bg-accent transition"
                >
                  {t("Open last report")}
                </button>
              </div>
            </section>
          )}

          {/* Everything else */}
          <section>
            <h2 className="text-center text-sm text-warm-muted mb-4">{t("Or try something else")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {byId(["conversation", "extempore", "story", "technical", "devsim", "pitch"]).map(
                (m, i) => (
                  <ModeCard
                    key={m.id}
                    mode={m}
                    onClick={() => onPick(m.id as ModeId)}
                    delay={i * 50}
                    disabled={!modelReady}
                  />
                ),
              )}
            </div>
          </section>

          {!modelReady && (
            <div className="w-full max-w-md mx-auto animate-fade-in">
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  {modelStatus.status === "error" ? (
                    <span className="text-destructive text-sm">{t(modelStatus.message)}</span>
                  ) : (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                      <span className="text-warm text-sm">
                        {modelStatus.status === "idle"
                          ? t("Preparing speech recognition…")
                          : modelStatus.message || t("Downloading model…")}
                      </span>
                    </>
                  )}
                </div>
                <div className="h-1.5 bg-input rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${Math.round((modelStatus.progress || 0) * 100)}%` }}
                  />
                </div>
                <p className="text-[11px] text-warm-muted/60 mt-2">
                  {t("One-time download, stored for future sessions")}
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const restLevel = () => 0;

function Stat({
  Icon,
  value,
  label,
  lit,
}: {
  Icon: typeof Flame;
  value: number;
  label: string;
  lit?: boolean;
}) {
  return (
    <div className="bg-card border border-border rounded-3xl px-3 py-4 text-center">
      <Icon
        className="w-5 h-5 mx-auto mb-1.5"
        strokeWidth={1.75}
        style={{ color: lit ? "var(--color-you)" : "var(--color-warm-muted)" }}
        aria-hidden="true"
      />
      <div className="text-2xl sm:text-3xl text-warm font-semibold tabular-nums leading-none">
        {value}
      </div>
      <div className="text-xs text-warm-muted mt-1.5">{label}</div>
    </div>
  );
}

function ModeCard({
  mode,
  onClick,
  delay,
  disabled,
}: {
  mode: ModeConfig;
  onClick: () => void;
  delay: number;
  disabled?: boolean;
}) {
  const t = useT();
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`group text-left bg-card border border-border rounded-3xl p-4 flex items-center gap-4 transition-all duration-300 animate-fade-up ${
        disabled ? "opacity-50 cursor-not-allowed" : "hover:border-primary/50 hover:-translate-y-0.5"
      }`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "backwards" }}
    >
      <span className="shrink-0 w-12 h-12 rounded-full bg-secondary text-warm flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <ModeIcon name={mode.icon} className="w-5 h-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base text-warm font-semibold">{t(mode.name)}</span>
        <span className="block text-sm text-warm-muted leading-snug mt-0.5">
          {mode.tagline ? t(mode.tagline) : null}
        </span>
      </span>
      <ArrowRight
        className="shrink-0 w-4 h-4 text-warm-muted/50 group-hover:text-primary group-hover:translate-x-0.5 transition"
        aria-hidden="true"
      />
    </button>
  );
}

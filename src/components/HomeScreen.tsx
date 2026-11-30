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
import { ModeIcon } from "./ModeIcon";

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
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  useEffect(() => {
    setDaysLeft(daysUntilInterview(loadInterviewSetup().interviewDate));
  }, []);

  const interview = MODES.find((m) => m.id === "interview")!;
  const answersInDraft = draft?.turns.filter((t) => t.role === "user").length ?? 0;
  const next = useMemo(() => recommendNext(sessions), [sessions]);
  const streakDays = liveStreak(streak);

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 md:px-10 py-6">
        <div className="text-warm-muted text-sm tracking-[0.25em] uppercase">{APP_SHORT_NAME}</div>
        <nav className="flex items-center gap-1 sm:gap-2 -mx-3 sm:mx-0">
          {[
            { label: "Progress", onClick: onOpenProgress },
            { label: "History", onClick: onOpenHistory },
            { label: "Settings", onClick: onOpenSettings },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className="text-xs text-warm-muted hover:text-warm transition px-3 py-1.5 rounded-lg hover:bg-accent/40"
            >
              {item.label}
            </button>
          ))}
          <AuthButton />
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center px-6 md:px-10 pt-4 pb-12">
        <div className="w-full max-w-5xl space-y-10">
          {isPremium ? (
            <div className="flex justify-end -mb-6">
              <button
                onClick={onUpgrade}
                className="text-xs px-3 py-1.5 rounded-full border border-primary/40 text-primary hover:bg-primary/10 transition"
              >
                Premium · no daily limit
              </button>
            </div>
          ) : (
            allowance && (
              <div
                className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 -mb-6 text-xs text-warm-muted"
                role="status"
              >
                <span
                  style={
                    allowance.exhausted || allowance.sessionsLeft === 0
                      ? { color: "var(--color-amber-soft)" }
                      : undefined
                  }
                >
                  {allowance.exhausted
                    ? "Free plan · today's limit reached"
                    : allowance.sessionsLeft === 0
                      ? "Free plan · less than one interview left today"
                      : `Free plan · about ${allowance.sessionsLeft} interview${allowance.sessionsLeft === 1 ? "" : "s"} left today`}
                </span>
                <button
                  onClick={onUpgrade}
                  className="px-3 py-1.5 rounded-full border border-border text-warm hover:border-warm/40 transition"
                >
                  Upgrade
                </button>
              </div>
            )
          )}

          {draft && (
            <div
              role="status"
              className="bg-card border border-primary/40 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in"
            >
              <div>
                <div className="text-warm font-medium">You have a session without a report</div>
                <p className="text-sm text-warm-muted mt-0.5">
                  {answersInDraft} answer{answersInDraft === 1 ? "" : "s"} saved from{" "}
                  {new Date(draft.updatedAt).toLocaleString()}.
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={onDiscardDraft}
                  className="px-4 py-2 rounded-xl text-sm text-warm-muted hover:text-warm hover:bg-accent/40 transition"
                >
                  Discard
                </button>
                <button
                  onClick={onRecoverDraft}
                  className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition"
                >
                  Get the report
                </button>
              </div>
            </div>
          )}

          {/* What to do next, from recent reports */}
          {next && (
            <section className="bg-card border border-border rounded-2xl p-6 md:p-7 animate-fade-up">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h2 className="text-[10px] uppercase tracking-[0.25em] text-warm-muted/70">
                  Next up for you
                </h2>
                <span className="text-xs text-warm-muted">
                  {streakDays > 0 && (
                    <>
                      <span className="text-warm font-medium tabular-nums">{streakDays}</span> day
                      streak ·{" "}
                    </>
                  )}
                  <span className="text-warm font-medium tabular-nums">{sessions.length}</span>{" "}
                  session{sessions.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="min-w-0">
                  <p className="text-lg text-warm leading-snug">
                    Your weakest area lately is{" "}
                    <span className="font-medium" style={{ color: "var(--color-amber-soft)" }}>
                      {next.area}
                    </span>{" "}
                    <span className="text-warm-muted text-sm tabular-nums">
                      ({next.score}/10 over {next.sessionCount} session
                      {next.sessionCount === 1 ? "" : "s"})
                    </span>
                  </p>
                  {next.drill && (
                    <p className="text-sm text-warm-muted mt-1.5 leading-relaxed">
                      {next.drill.drill.seconds}-second drill: {next.drill.drill.prompt}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    onClick={() => onOpenReport(next.latestReportId)}
                    className="px-4 py-2.5 rounded-xl text-sm bg-secondary text-warm hover:bg-accent transition"
                  >
                    Open last report
                  </button>
                  {next.drill && (
                    <button
                      onClick={() => onStartDrill(next.drill!.drill, next.drill!.reportId)}
                      disabled={!modelReady}
                      className="px-4 py-2.5 rounded-xl text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition disabled:opacity-50"
                    >
                      Do the drill
                    </button>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Interview practice */}
          <section>
            <SectionLabel>Interview practice</SectionLabel>
            <div className="bg-card border border-border rounded-2xl p-7 md:p-10 animate-fade-up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-warm-muted/70 mb-3">
                    {daysLeft === null
                      ? next
                        ? "Full mock interview"
                        : "Start here"
                      : daysLeft === 0
                        ? "Your interview is today"
                        : `${daysLeft} day${daysLeft === 1 ? "" : "s"} until your interview`}
                  </div>
                  <h1 className="text-3xl md:text-4xl text-warm font-light tracking-tight leading-tight">
                    Practice your next interview out loud
                  </h1>
                  <p className="text-warm-muted text-sm md:text-base leading-relaxed mt-3">
                    {interview.description}
                  </p>
                </div>
                <button
                  onClick={() => onPick("interview")}
                  disabled={!modelReady}
                  className="shrink-0 px-7 py-3.5 rounded-xl font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Start a mock interview
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {byId(["technical", "devsim", "pitch"]).map((m, i) => (
                <ModeCard
                  key={m.id}
                  mode={m}
                  onClick={() => onPick(m.id as ModeId)}
                  delay={i * 70}
                  disabled={!modelReady}
                />
              ))}
            </div>
          </section>

          {/* Speaking practice */}
          <section>
            <SectionLabel>Speaking practice</SectionLabel>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {byId(["conversation", "extempore", "story"]).map((m, i) => (
                <ModeCard
                  key={m.id}
                  mode={m}
                  onClick={() => onPick(m.id as ModeId)}
                  delay={i * 70 + 210}
                  disabled={!modelReady}
                />
              ))}
            </div>
          </section>

          {!modelReady && (
            <div className="w-full max-w-md mx-auto animate-fade-in">
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  {modelStatus.status === "error" ? (
                    <span className="text-destructive text-sm">{modelStatus.message}</span>
                  ) : (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                      <span className="text-warm text-sm">
                        {modelStatus.status === "idle"
                          ? "Preparing speech recognition…"
                          : modelStatus.message || "Downloading model…"}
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
                  One-time download, stored for future sessions
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[10px] uppercase tracking-[0.25em] text-warm-muted/70 mb-4 px-1">
      {children}
    </h2>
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
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`group text-left bg-card border border-border rounded-2xl p-6 transition-all duration-300 animate-fade-up ${
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "hover:border-warm/30 hover:bg-card/80 hover:-translate-y-0.5"
      }`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "backwards" }}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <span className="text-warm-muted group-hover:text-primary transition">
          <ModeIcon name={mode.icon} className="w-6 h-6" />
        </span>
        {/* Says what kind of exercise this is: a conversation or a single timed answer. */}
        <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-secondary text-warm-muted">
          {mode.short}
        </span>
      </div>
      <h3 className="text-xl text-warm font-medium mb-2">{mode.name}</h3>
      <p className="text-sm text-warm-muted leading-relaxed">{mode.description}</p>
    </button>
  );
}

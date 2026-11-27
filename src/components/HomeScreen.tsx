import { useEffect, useState } from "react";
import { MODES, type ModeConfig, type ModeId } from "@/config/modes";
import { APP_SHORT_NAME } from "@/config/brand";
import { daysUntilInterview, loadInterviewSetup } from "@/config/interview";
import type { ResumeState, StreakState } from "@/hooks/useSessionStore";
import type { WhisperLoadProgress } from "@/hooks/useWhisperSTT";
import type { SessionDraft } from "@/utils/sessionDraft";
import { ResumePanel } from "./ResumePanel";
import { AuthButton } from "./AuthButton";

interface Props {
  onPick: (mode: ModeId) => void;
  onOpenSettings: () => void;
  onOpenHistory: () => void;
  onOpenProgress: () => void;
  streak: StreakState;
  totalSessions: number;
  resume: ResumeState | null;
  onResumeChange: (r: ResumeState | null) => void;
  modelReady: boolean;
  modelStatus: WhisperLoadProgress;
  /** A spoken session that ended without a report. */
  draft: SessionDraft | null;
  onRecoverDraft: () => void;
  onDiscardDraft: () => void;
}

const byId = (ids: string[]) =>
  ids.map((id) => MODES.find((m) => m.id === id)).filter(Boolean) as ModeConfig[];

export function HomeScreen({
  onPick,
  onOpenSettings,
  onOpenHistory,
  onOpenProgress,
  streak,
  totalSessions,
  resume,
  onResumeChange,
  modelReady,
  modelStatus,
  draft,
  onRecoverDraft,
  onDiscardDraft,
}: Props) {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);
  useEffect(() => {
    setDaysLeft(daysUntilInterview(loadInterviewSetup().interviewDate));
  }, []);

  const interview = MODES.find((m) => m.id === "interview")!;
  const conversation = MODES.find((m) => m.id === "conversation")!;
  const answersInDraft = draft?.turns.filter((t) => t.role === "user").length ?? 0;

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <header className="flex items-center justify-between px-6 md:px-10 py-6">
        <div className="text-warm-muted text-sm tracking-[0.25em] uppercase">{APP_SHORT_NAME}</div>
        <nav className="flex items-center gap-2">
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

      <main className="flex-1 flex flex-col items-center px-6 md:px-10 pt-4 pb-10">
        <div className="w-full max-w-5xl space-y-8">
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

          {/* Primary: the mock interview */}
          <section className="bg-card border border-border rounded-3xl p-7 md:p-10 animate-fade-up">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="text-[10px] uppercase tracking-[0.25em] text-warm-muted/70 mb-3">
                  {daysLeft === null
                    ? "Start here"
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
                className="shrink-0 px-7 py-3.5 rounded-xl font-medium text-white shadow-lg shadow-primary/20 hover:shadow-primary/45 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(135deg, var(--color-primary), #9333ea)" }}
              >
                Start a mock interview
              </button>
            </div>
            <div className="mt-6 border-t border-border/50 pt-5">
              <ResumePanel resume={resume} onChange={onResumeChange} />
            </div>
          </section>

          {/* Secondary: conversation practice */}
          <section>
            <SectionLabel>Improve how you speak</SectionLabel>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ModeCard
                mode={conversation}
                onClick={() => onPick("conversation")}
                delay={0}
                disabled={!modelReady}
              />
              {byId(["extempore", "story"]).map((m, i) => (
                <ModeCard
                  key={m.id}
                  mode={m}
                  onClick={() => onPick(m.id as ModeId)}
                  delay={(i + 1) * 70}
                  disabled={!modelReady}
                />
              ))}
            </div>
          </section>

          <section>
            <SectionLabel>More interview practice</SectionLabel>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {byId(["technical", "devsim", "pitch"]).map((m, i) => (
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

      <footer className="px-6 md:px-10 py-6 flex flex-wrap items-center gap-5 text-sm text-warm-muted">
        <span>
          <span className="text-warm font-medium tabular-nums">{streak.count}</span> day streak
        </span>
        <span className="opacity-50">•</span>
        <span>
          <span className="text-warm font-medium tabular-nums">{totalSessions}</span> sessions
        </span>
      </footer>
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
      <div className="flex items-start justify-between mb-4">
        <span className="text-2xl text-warm-muted group-hover:text-warm transition">
          {mode.icon}
        </span>
        <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-secondary text-warm-muted">
          {mode.difficulty}
        </span>
      </div>
      <h3 className="text-xl text-warm font-medium mb-1">{mode.name}</h3>
      <p className="text-xs text-warm-muted/80 mb-3">{mode.short}</p>
      <p className="text-sm text-warm-muted leading-relaxed">{mode.description}</p>
    </button>
  );
}

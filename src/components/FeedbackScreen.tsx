import { useMemo, type ReactNode } from "react";
import type { Drill, FeedbackPayload } from "@/hooks/useGroqAI";
import { ScoreCircle } from "./ScoreCircle";
import { countFillers, highlightFillers } from "@/utils/fillerWords";
import { deliverySignals, UNCLEAR_BELOW } from "@/utils/speechMetrics";
import { normText } from "@/utils/reportEvidence";
import { tx, useT } from "@/i18n";

interface Props {
  question: string;
  transcript: string;
  /** Null while the report is being built or after it failed. */
  feedback: FeedbackPayload | null;
  loading: boolean;
  error?: string | null;
  showFillers: boolean;
  mode?: string;
  /** When the session took place, for reports opened from history. */
  date?: number;
  /** Recordings of each user turn from the session that just ended (not kept after reload). */
  audioUrls?: string[][];
  onEnd: () => void;
  onRetry?: () => void;
  /** Each action is offered only when its handler is given. */
  onStartDrill?: (drill: Drill) => void;
  onPracticeAgain?: () => void;
  onTryAgain?: () => void;
  onNext?: () => void;
  /** Shown on a drill's feedback: return to the report the drill came from. */
  onBackToReport?: () => void;
  /** Something the user should know about this report, shown under the verdict. */
  notice?: ReactNode;
}

const SESSION_MODES = ["interview", "conversation", "devsim", "pitch"];

function verdictFor(overall: number) {
  if (overall >= 8) return tx("Strong. Keep doing what worked.");
  if (overall >= 6.5) return tx("Solid, with a few clear things to tighten.");
  if (overall >= 5) return tx("Mixed. The basics are there; the fixes below will move it most.");
  return tx("Needs work. Start with the fixes below, one at a time.");
}

function scoreLabels(mode?: string) {
  if (mode === "story")
    return {
      structure: tx("Narrative arc"),
      clarity: tx("Engagement"),
      completeness: tx("Pacing"),
      confidence: tx("Delivery"),
    };
  if (mode === "devsim")
    return {
      structure: tx("Structure"),
      clarity: tx("Tech clarity"),
      completeness: tx("Coverage"),
      confidence: tx("Collaboration"),
    };
  if (mode === "pitch")
    return {
      structure: tx("Pitch flow"),
      clarity: tx("Persuasion"),
      completeness: tx("Objection handling"),
      confidence: tx("Delivery"),
    };
  return {
    structure: tx("Structure"),
    clarity: tx("Clarity"),
    completeness: tx("Completeness"),
    confidence: tx("Confidence"),
  };
}

export function FeedbackScreen({
  question,
  transcript,
  feedback,
  loading,
  error,
  showFillers,
  mode,
  date,
  audioUrls,
  onEnd,
  onRetry,
  onStartDrill,
  onPracticeAgain,
  onTryAgain,
  onNext,
  onBackToReport,
  notice,
}: Props) {
  const t = useT();
  // Spoken two-way modes get a whole-session report; known before the report arrives.
  const isSessionReport =
    !!feedback?.answers?.length || !!feedback?.metrics || SESSION_MODES.includes(mode ?? "");
  const metrics = feedback?.metrics;
  const labels = useMemo(() => scoreLabels(mode), [mode]);

  // Tie each piece of answer feedback back to the turn it quotes, for replay and timing.
  const answerDetails = useMemo(() => {
    const userTurns = (feedback?.turns ?? []).filter((turn) => turn.role === "user");
    return (feedback?.answers ?? []).map((answer) => {
      // Newer reports name the reply; older ones are matched by their quote.
      const quote = normText(answer.quote);
      const index =
        answer.answer && answer.answer <= userTurns.length
          ? answer.answer - 1
          : quote
            ? userTurns.findIndex((turn) => normText(turn.content).includes(quote))
            : -1;
      return {
        answer,
        metric: index >= 0 ? metrics?.answers[index] : undefined,
        audio: index >= 0 ? audioUrls?.[index] : undefined,
      };
    });
  }, [feedback, metrics, audioUrls]);

  const fillerCount = useMemo(() => countFillers(transcript), [transcript]);
  const tokens = useMemo(() => highlightFillers(transcript), [transcript]);

  const scores = feedback?.scores;
  const overall = scores
    ? (scores.structure + scores.clarity + scores.completeness + scores.confidence_estimate) / 4
    : 0;
  const improve = feedback?.improve ?? [];
  const topFixes = improve.slice(0, 3);
  const otherFixes = improve.slice(3);
  const nailed = feedback?.nailed ?? [];
  const framework = feedback?.ideal_framework ?? [];
  const resources = feedback?.resources ?? [];
  const drills = feedback?.drills ?? [];

  const transcriptBlock = (
    <details
      className="bg-card border border-border rounded-2xl group"
      open={!isSessionReport || !feedback}
    >
      <summary className="cursor-pointer select-none p-6 flex items-center justify-between gap-4 text-xs uppercase tracking-widest text-warm-muted">
        <span>{isSessionReport ? t("Full transcript") : t("Your answer")}</span>
        <span className="normal-case tracking-normal text-warm-muted/70 group-open:hidden">
          {t("Show")}
        </span>
        <span className="normal-case tracking-normal text-warm-muted/70 hidden group-open:inline">
          {t("Hide")}
        </span>
      </summary>
      <div className="px-6 pb-6 leading-relaxed text-[15px]">
        {transcript ? (
          <p className="text-warm whitespace-pre-line">
            {tokens.map((token, i) =>
              token.filler && showFillers ? (
                <span
                  key={i}
                  className="rounded px-1"
                  style={{
                    background: "color-mix(in oklab, var(--color-amber-soft) 25%, transparent)",
                    color: "var(--color-amber-soft)",
                  }}
                >
                  {token.text}
                </span>
              ) : (
                <span key={i}>{token.text}</span>
              ),
            )}
          </p>
        ) : (
          <p className="text-warm-muted italic">{t("No words were captured this round.")}</p>
        )}
        {showFillers && !!transcript && (
          <p className="text-xs text-warm-muted mt-4">
            {t("Filler words detected:")} <span className="text-warm font-medium">{fillerCount}</span>
          </p>
        )}
      </div>
    </details>
  );

  // Reference material: central for a single answer, secondary after a whole session.
  const extras = feedback && (
    <>
      {framework.length > 0 && (
        <Section title={t("A structure for this answer")}>
          <ol className="space-y-2">
            {framework.map((p, i) => (
              <li key={i} className="flex gap-3 text-warm">
                <span className="text-warm-muted text-xs mt-1.5 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] leading-relaxed">{p}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}
      {feedback.improved_response && (
        <Section title={t("A stronger version")} tone="success">
          <p className="text-[15px] leading-relaxed text-warm italic">
            "{feedback.improved_response}"
          </p>
        </Section>
      )}
      {resources.length > 0 && (
        <Section title={t("Resources to learn more")}>
          <div className="space-y-3">
            {resources.map((r, i) => (
              <div key={i} className="flex flex-col gap-1 border-l-2 border-primary/30 pl-3">
                <div className="flex items-center gap-2">
                  <span className="text-warm font-medium">{r.title}</span>
                  <span className="text-xs text-warm-muted uppercase tracking-wider">{r.type}</span>
                </div>
                <p className="text-[14px] text-warm/80 leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </Section>
      )}
    </>
  );
  const hasExtras = framework.length > 0 || !!feedback?.improved_response || resources.length > 0;

  return (
    <div className="min-h-screen bg-canvas">
      <header className="px-6 md:px-10 py-5 border-b border-border/40 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="text-warm-muted text-sm tracking-[0.25em] uppercase">
            {isSessionReport ? t("Session report") : t("Feedback")}
          </div>
          {date && (
            <div className="text-[11px] text-warm-muted/70 mt-0.5">
              {new Date(date).toLocaleString()}
            </div>
          )}
        </div>
        <button
          onClick={onEnd}
          className="shrink-0 text-xs text-warm-muted hover:text-warm transition px-3 py-1.5 rounded-lg hover:bg-accent/40"
        >
          {t("Back to home")}
        </button>
      </header>

      <div className="max-w-3xl mx-auto p-6 md:p-10 space-y-6">
        {loading && (
          <div
            className="bg-card border border-border rounded-2xl p-10 text-center animate-fade-in"
            role="status"
          >
            <div className="mx-auto mb-5 w-6 h-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <div className="text-warm text-lg mb-2">
              {isSessionReport ? t("Reviewing your session…") : t("Reading your answer…")}
            </div>
            <div className="text-warm-muted text-sm">
              {isSessionReport
                ? t("Going through every answer to build your report. This can take up to a minute.")
                : t("Building feedback for you.")}
            </div>
          </div>
        )}

        {error && !loading && (
          <div
            className="bg-card border border-destructive/40 rounded-2xl p-8 animate-fade-in"
            role="alert"
          >
            <div className="text-warm mb-3">
              {isSessionReport
                ? t("The report didn't come through.")
                : t("The feedback didn't come through.")}
            </div>
            <p className="text-warm-muted text-sm mb-5">{error}</p>
            <div className="flex flex-wrap gap-3">
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
                >
                  {t("Try again")}
                </button>
              )}
              <button
                onClick={onEnd}
                className="px-5 py-2.5 rounded-xl text-warm-muted hover:text-warm transition"
              >
                {t("Back to home")}
              </button>
            </div>
          </div>
        )}

        {!feedback && transcriptBlock}

        {feedback && scores && !loading && (
          <div className="space-y-6 animate-fade-up">
            {/* 1. The verdict */}
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="shrink-0 self-center">
                  <ScoreCircle value={overall} label={t("Overall")} />
                </div>
                <div className="min-w-0 flex-1">
                  <h1 className="text-xl md:text-2xl text-warm font-light leading-snug">
                    {t(verdictFor(overall))}
                  </h1>
                  <p className="text-sm text-warm-muted mt-2 leading-relaxed whitespace-pre-line">
                    {question}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 mt-6 pt-6 border-t border-border/50">
                <ScoreBar label={t(labels.structure)} value={scores.structure} />
                <ScoreBar label={t(labels.clarity)} value={scores.clarity} />
                <ScoreBar label={t(labels.completeness)} value={scores.completeness} />
                <ScoreBar label={t(labels.confidence)} value={scores.confidence_estimate} />
              </div>
            </div>

            {notice}

            {/* 2. What to change first */}
            {topFixes.length > 0 && (
              <Section title={t("Fix these first")} tone="amber">
                <ol className="space-y-3">
                  {topFixes.map((p, i) => (
                    <li key={i} className="flex gap-3 text-warm">
                      <span
                        className="shrink-0 w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center mt-0.5"
                        style={{
                          background:
                            "color-mix(in oklab, var(--color-amber-soft) 18%, transparent)",
                          color: "var(--color-amber-soft)",
                        }}
                      >
                        {i + 1}
                      </span>
                      <span className="text-[15px] leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ol>
                {otherFixes.length > 0 && (
                  <ul className="space-y-2 mt-4 pt-4 border-t border-border/50">
                    {otherFixes.map((p, i) => (
                      <li key={i} className="flex gap-3 text-warm/90">
                        <span className="text-amber-soft mt-0.5">→</span>
                        <span className="text-[14px] leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Section>
            )}

            {/* 3. The evidence */}
            {answerDetails.length > 0 && (
              <Section title={t("Answer by answer")}>
                <div className="space-y-5">
                  {answerDetails.map(({ answer, metric, audio }, i) => (
                    <div key={i} className="border-l-2 border-primary/30 pl-4 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-warm font-medium text-[15px]">{answer.question}</span>
                        {answer.competency && (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-secondary text-warm-muted">
                            {answer.competency}
                          </span>
                        )}
                        <span className="text-xs text-warm-muted tabular-nums">
                          {answer.score}/10
                        </span>
                      </div>
                      {answer.quote && (
                        <p className="text-[14px] text-warm/80 italic">
                          {t('You said: "{quote}"', { quote: answer.quote })}
                        </p>
                      )}
                      {metric && (metric.wpm !== null || metric.fillers > 0) && (
                        <p className="text-[11px] text-warm-muted">
                          {[
                            metric.speechSec
                              ? t("{seconds} s", { seconds: Math.round(metric.speechSec) })
                              : null,
                            metric.wpm !== null
                              ? t("{wpm} words/min", { wpm: metric.wpm })
                              : null,
                            metric.fillers === 1
                              ? t("{count} filler", { count: metric.fillers })
                              : t("{count} fillers", { count: metric.fillers }),
                            metric.hesitations
                              ? metric.hesitations === 1
                                ? t("{count} long pause", { count: metric.hesitations })
                                : t("{count} long pauses", { count: metric.hesitations })
                              : null,
                            metric.startDelaySec !== undefined && metric.startDelaySec > 3
                              ? t("{seconds} s to start", { seconds: metric.startDelaySec })
                              : null,
                            metric.clarity !== undefined && metric.clarity < UNCLEAR_BELOW
                              ? t("hard to make out in places")
                              : null,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                      {audio?.map((url, j) => (
                        <audio
                          key={j}
                          controls
                          preload="none"
                          src={url}
                          className="h-8 w-full max-w-sm"
                        >
                          <track kind="captions" />
                        </audio>
                      ))}
                      {answer.missing && (
                        <p className="text-[14px] text-warm leading-relaxed">
                          <span style={{ color: "var(--color-amber-soft)" }}>{t("Missing:")} </span>
                          {answer.missing}
                        </p>
                      )}
                      {answer.stronger && (
                        <p className="text-[14px] text-warm leading-relaxed bg-card/50 p-3 rounded-xl border border-border/50">
                          <span style={{ color: "var(--color-success)" }}>{t("Stronger:")} </span>
                          {answer.stronger}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* 4. What to do about it */}
            {drills.length > 0 && onStartDrill && (
              <Section title={t("Drills for your weak spots")} tone="amber">
                <p className="text-xs text-warm-muted -mt-1 mb-4">
                  {t("Each drill is a short timed answer. You come back to this report afterwards.")}
                </p>
                <div className="space-y-3">
                  {drills.map((drill, i) => (
                    <div
                      key={i}
                      className="flex flex-col md:flex-row md:items-center gap-3 justify-between bg-card/50 p-4 rounded-xl border border-border/50"
                    >
                      <div className="min-w-0">
                        <div className="text-warm font-medium text-[15px]">
                          {drill.title}{" "}
                          <span className="text-xs text-warm-muted font-normal">
                            · {t("{seconds} s", { seconds: drill.seconds })}
                          </span>
                        </div>
                        {drill.focus && (
                          <div className="text-xs text-warm-muted mt-0.5">
                            {t("Targets: {focus}", { focus: drill.focus })}
                          </div>
                        )}
                        <p className="text-[14px] text-warm/85 leading-relaxed mt-1.5">
                          {drill.prompt}
                        </p>
                      </div>
                      <button
                        onClick={() => onStartDrill(drill)}
                        className="shrink-0 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition"
                      >
                        {t("Do this drill")}
                      </button>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {/* 5. Delivery */}
            {metrics && (
              <Section title={t("How you spoke")}>
                <p className="text-xs text-warm-muted -mt-1 mb-4">
                  {metrics.delivery
                    ? t(
                        "Measured from your recording. These describe how you sounded, not how you felt.",
                      )
                    : t(
                        "Measured from your recording timing. These describe how you sounded, not how you felt.",
                      )}
                </p>
                <ul className="divide-y divide-border/50">
                  {deliverySignals(metrics).map((signal) => (
                    <li key={signal.label} className="py-3 flex gap-3">
                      <span
                        className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                        style={{
                          background:
                            signal.state === "steady"
                              ? "var(--color-success)"
                              : signal.state === "watch"
                                ? "var(--color-amber-soft)"
                                : "var(--color-border)",
                        }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-[15px] text-warm">
                            {t(signal.label)}
                            <span className="sr-only">
                              {signal.state === "watch"
                                ? ` ${t("(worth working on)")}`
                                : signal.state === "steady"
                                  ? ` ${t("(steady)")}`
                                  : ""}
                            </span>
                          </span>
                          <span className="text-[15px] text-warm tabular-nums shrink-0">
                            {t(signal.value, signal.valueVars)}
                          </span>
                        </div>
                        <p className="text-xs text-warm-muted mt-0.5 leading-relaxed">
                          {t(signal.note, signal.noteVars)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="text-[11px] text-warm-muted/70 mt-3">
                  <span style={{ color: "var(--color-success)" }}>●</span>{" "}
                  {t("within the usual range")} ·{" "}
                  <span style={{ color: "var(--color-amber-soft)" }}>●</span>{" "}
                  {t("worth working on")}
                  {metrics.avgAnswerSec !== null &&
                    ` · ${t("Average answer {average} s, longest {longest} s", {
                      average: Math.round(metrics.avgAnswerSec),
                      longest: Math.round(metrics.longestAnswerSec),
                    })}`}
                </p>
                {metrics.avgResponseDelaySec !== null && (
                  <p className="text-[11px] text-warm-muted/70 mt-4">
                    {t("Average wait for a reply after you stopped talking: {seconds} s.", {
                      seconds: metrics.avgResponseDelaySec,
                    })}
                  </p>
                )}
              </Section>
            )}

            {!!feedback.competencies?.length && (
              <Section title={t("Competencies")}>
                <div className="space-y-2.5">
                  {feedback.competencies.map((c) => (
                    <ScoreBar key={c.name} label={c.name} value={c.score} wide />
                  ))}
                </div>
              </Section>
            )}

            {nailed.length > 0 && (
              <Section title={t("What you did well")} tone="success">
                <ul className="space-y-2">
                  {nailed.map((p, i) => (
                    <li key={i} className="flex gap-3 text-warm">
                      <span className="text-success mt-1">✓</span>
                      <span className="text-[15px] leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {/* 6. Reference material */}
            {hasExtras &&
              (isSessionReport ? (
                <details className="group">
                  <summary className="cursor-pointer select-none text-xs uppercase tracking-widest text-warm-muted px-1 py-2">
                    <span className="group-open:hidden">
                      {t("Show answer structure, a stronger version and resources")}
                    </span>
                    <span className="hidden group-open:inline">{t("Hide reference material")}</span>
                  </summary>
                  <div className="space-y-6 mt-4">{extras}</div>
                </details>
              ) : (
                extras
              ))}

            {feedback.reframe && (
              <p className="text-warm-muted text-[15px] leading-relaxed italic px-1">
                {t('One thought to keep: "{thought}"', { thought: feedback.reframe })}
              </p>
            )}

            {transcriptBlock}

            {/* 7. What next */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {onBackToReport && (
                <button onClick={onBackToReport} className={primaryBtn}>
                  {t("Back to your report")}
                </button>
              )}
              {onPracticeAgain && (
                <button
                  onClick={onPracticeAgain}
                  className={onBackToReport ? secondaryBtn : primaryBtn}
                >
                  {t("Start another round")}
                </button>
              )}
              {onNext && (
                <button onClick={onNext} className={onBackToReport ? secondaryBtn : primaryBtn}>
                  {t("Next question")}
                </button>
              )}
              {onTryAgain && (
                <button onClick={onTryAgain} className={secondaryBtn}>
                  {t("Try again (same question)")}
                </button>
              )}
              <button
                onClick={onEnd}
                className="px-5 py-3 rounded-xl text-warm-muted hover:text-warm transition"
              >
                {t("Back to home")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const primaryBtn =
  "px-5 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition";
const secondaryBtn =
  "px-5 py-3 rounded-xl bg-secondary text-warm font-medium hover:bg-accent transition";

function ScoreBar({ label, value, wide }: { label: string; value: number; wide?: boolean }) {
  const color =
    value >= 8
      ? "var(--color-success)"
      : value >= 5
        ? "var(--color-amber-soft)"
        : "var(--color-destructive)";
  return (
    <div className="flex items-center gap-3">
      <span className={`${wide ? "w-40" : "w-32"} shrink-0 text-sm text-warm truncate`}>
        {label}
      </span>
      <div className="flex-1 h-1.5 bg-input rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${Math.max(0, Math.min(10, value)) * 10}%`, background: color }}
        />
      </div>
      <span className="text-xs text-warm-muted tabular-nums w-10 text-right">{value}/10</span>
    </div>
  );
}

function Section({
  title,
  tone,
  children,
}: {
  title: string;
  tone?: "success" | "amber";
  children: ReactNode;
}) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div
        className="text-xs uppercase tracking-widest mb-3"
        style={{
          color:
            tone === "success"
              ? "var(--color-success)"
              : tone === "amber"
                ? "var(--color-amber-soft)"
                : "var(--color-warm-muted)",
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}

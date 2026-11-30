import { useMemo } from "react";
import type { Drill, FeedbackPayload } from "@/hooks/useGroqAI";
import { ScoreCircle } from "./ScoreCircle";
import { countFillers, highlightFillers } from "@/utils/fillerWords";

interface Props {
  question: string;
  transcript: string;
  feedback: FeedbackPayload | null;
  loading: boolean;
  error?: string | null;
  showFillers: boolean;
  onTryAgain: () => void;
  onNext: () => void;
  onEnd: () => void;
  onRetry: () => void;
  mode?: string;
  /** Recordings of each user turn from the session that just ended (not kept after reload). */
  audioUrls?: string[][];
  onStartDrill?: (drill: Drill) => void;
}

const norm = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/ +/g, " ")
    .trim();

export function FeedbackScreen({
  question,
  transcript,
  feedback,
  loading,
  error,
  showFillers,
  onTryAgain,
  onNext,
  onEnd,
  onRetry,
  mode,
  audioUrls,
  onStartDrill,
}: Props) {
  // Spoken two-way modes get a whole-session report; known before the report arrives.
  const isSessionReport =
    !!feedback?.answers?.length ||
    !!feedback?.metrics ||
    ["interview", "conversation", "devsim", "pitch"].includes(mode ?? "");
  const metrics = feedback?.metrics;

  // Tie each piece of answer feedback back to the turn it quotes, for replay and timing.
  const answerDetails = useMemo(() => {
    const userTurns = (feedback?.turns ?? []).filter((t) => t.role === "user");
    return (feedback?.answers ?? []).map((answer) => {
      const quote = norm(answer.quote);
      const index = quote ? userTurns.findIndex((t) => norm(t.content).includes(quote)) : -1;
      return {
        answer,
        metric: index >= 0 ? metrics?.answers[index] : undefined,
        audio: index >= 0 ? audioUrls?.[index] : undefined,
      };
    });
  }, [feedback, metrics, audioUrls]);

  const fillerCount = useMemo(() => countFillers(transcript), [transcript]);
  const tokens = useMemo(() => highlightFillers(transcript), [transcript]);

  const labels = useMemo(() => {
    if (mode === "story") {
      return {
        structure: "Narrative Arc",
        clarity: "Engagement",
        completeness: "Pacing",
        confidence: "Delivery",
      };
    }
    if (mode === "devsim") {
      return {
        structure: "Structure",
        clarity: "Tech Clarity",
        completeness: "Coverage",
        confidence: "Collaboration",
      };
    }
    if (mode === "pitch") {
      return {
        structure: "Pitch Flow",
        clarity: "Persuasion",
        completeness: "Objection Handling",
        confidence: "Delivery",
      };
    }
    return {
      structure: "Structure",
      clarity: "Clarity",
      completeness: "Completeness",
      confidence: "Confidence",
    };
  }, [mode]);

  return (
    <div className="min-h-screen bg-canvas">
      <header className="px-6 md:px-10 py-5 border-b border-border/40 flex items-center justify-between">
        <div className="text-warm-muted text-sm tracking-[0.25em] uppercase">
          {isSessionReport ? "Session report" : "Feedback"}
        </div>
        <button
          onClick={onEnd}
          className="text-xs text-warm-muted hover:text-warm transition px-3 py-1.5 rounded-lg hover:bg-accent/40"
        >
          End session
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-10 max-w-7xl mx-auto">
        {/* Left — transcript */}
        <div className="lg:col-span-5 animate-fade-up">
          <div className="text-xs uppercase tracking-widest text-warm-muted mb-2">
            {isSessionReport ? "Session" : "Question"}
          </div>
          <p className="text-warm/90 text-base mb-8 leading-relaxed whitespace-pre-line">{question}</p>

          <div className="text-xs uppercase tracking-widest text-warm-muted mb-2">
            {isSessionReport ? "Full transcript" : "Your answer"}
          </div>
          <div className="bg-card border border-border rounded-xl p-5 leading-relaxed text-[15px]">
            {transcript ? (
              <p className="text-warm whitespace-pre-line">
                {tokens.map((t, i) =>
                  t.filler && showFillers ? (
                    <span
                      key={i}
                      className="rounded px-1"
                      style={{ background: "color-mix(in oklab, var(--color-amber-soft) 25%, transparent)", color: "var(--color-amber-soft)" }}
                    >
                      {t.text}
                    </span>
                  ) : (
                    <span key={i}>{t.text}</span>
                  )
                )}
              </p>
            ) : (
              <p className="text-warm-muted italic">No words were captured this round.</p>
            )}
          </div>
          {showFillers && (
            <p className="text-xs text-warm-muted mt-3">
              Filler words detected: <span className="text-warm font-medium">{fillerCount}</span>
            </p>
          )}
        </div>

        {/* Right — feedback */}
        <div className="lg:col-span-7">
          {loading && (
            <div className="bg-card border border-border rounded-2xl p-10 text-center animate-fade-in">
              <div className="text-warm text-lg mb-2">
                {isSessionReport ? "Reviewing your session…" : "Reading your answer…"}
              </div>
              <div className="text-warm-muted text-sm">
                {isSessionReport
                  ? "Going through every answer to build your report. This can take up to a minute."
                  : "Building feedback for you."}
              </div>
            </div>
          )}

          {error && !loading && (
            <div className="bg-card border border-destructive/40 rounded-2xl p-8 animate-fade-in">
              <div className="text-warm mb-3">Something went sideways.</div>
              <p className="text-warm-muted text-sm mb-5">{error}</p>
              <button
                onClick={onRetry}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
              >
                Try again
              </button>
            </div>
          )}

          {feedback && !loading && (
            <div className="space-y-6 animate-fade-up">
              <div className="bg-card border border-border rounded-2xl p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <ScoreCircle value={feedback.scores.structure} label={labels.structure} delay={0} />
                  <ScoreCircle value={feedback.scores.clarity} label={labels.clarity} delay={120} />
                  <ScoreCircle value={feedback.scores.completeness} label={labels.completeness} delay={240} />
                  <ScoreCircle value={feedback.scores.confidence_estimate} label={labels.confidence} delay={360} />
                </div>
              </div>

              {metrics && (
                <div className="bg-card border border-border rounded-2xl p-6">
                  <div className="text-xs uppercase tracking-widest text-warm-muted mb-4">How you spoke</div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Metric
                      label="Pace"
                      value={metrics.avgWpm !== null ? `${metrics.avgWpm}` : "n/a"}
                      unit="words/min"
                      hint="120 to 160 is easy to follow"
                    />
                    <Metric
                      label="Filler words"
                      value={metrics.fillersPerMin !== null ? `${metrics.fillersPerMin}` : `${metrics.fillers}`}
                      unit={metrics.fillersPerMin !== null ? "per minute" : "total"}
                      hint={`${metrics.fillers} in total`}
                    />
                    <Metric
                      label="Average answer"
                      value={metrics.avgAnswerSec !== null ? `${Math.round(metrics.avgAnswerSec)}` : "n/a"}
                      unit="seconds"
                      hint={`Longest: ${Math.round(metrics.longestAnswerSec)} s`}
                    />
                    <Metric
                      label="Longest pause"
                      value={`${metrics.longestPauseSec}`}
                      unit="seconds"
                      hint="Inside a single answer"
                    />
                  </div>
                  {metrics.avgResponseDelaySec !== null && (
                    <p className="text-[11px] text-warm-muted/70 mt-4">
                      Average wait for a reply after you stopped talking: {metrics.avgResponseDelaySec} s.
                    </p>
                  )}
                </div>
              )}

              {answerDetails.length > 0 && (
                <Section title="Answer by answer">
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
                          <span className="text-xs text-warm-muted tabular-nums">{answer.score}/10</span>
                        </div>
                        {answer.quote && (
                          <p className="text-[14px] text-warm/80 italic">You said: "{answer.quote}"</p>
                        )}
                        {metric && (metric.wpm !== null || metric.fillers > 0) && (
                          <p className="text-[11px] text-warm-muted">
                            {[
                              metric.speechSec ? `${Math.round(metric.speechSec)} s` : null,
                              metric.wpm !== null ? `${metric.wpm} words/min` : null,
                              `${metric.fillers} filler${metric.fillers === 1 ? "" : "s"}`,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                        {audio?.map((url, j) => (
                          <audio key={j} controls preload="none" src={url} className="h-8 w-full max-w-sm">
                            <track kind="captions" />
                          </audio>
                        ))}
                        {answer.missing && (
                          <p className="text-[14px] text-warm leading-relaxed">
                            <span style={{ color: "var(--color-amber-soft)" }}>Missing: </span>
                            {answer.missing}
                          </p>
                        )}
                        {answer.stronger && (
                          <p className="text-[14px] text-warm leading-relaxed bg-card/50 p-3 rounded-xl border border-border/50">
                            <span style={{ color: "var(--color-success)" }}>Stronger: </span>
                            {answer.stronger}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {!!feedback.competencies?.length && (
                <Section title="Competencies">
                  <div className="space-y-2.5">
                    {feedback.competencies.map((c) => (
                      <div key={c.name} className="flex items-center gap-3">
                        <span className="w-40 shrink-0 text-sm text-warm truncate">{c.name}</span>
                        <div className="flex-1 h-1.5 bg-input rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${c.score * 10}%` }} />
                        </div>
                        <span className="text-xs text-warm-muted tabular-nums w-10 text-right">{c.score}/10</span>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              {!!feedback.drills?.length && onStartDrill && (
                <Section title="Drills for your weak spots" tone="amber">
                  <div className="space-y-3">
                    {feedback.drills.map((drill, i) => (
                      <div
                        key={i}
                        className="flex flex-col md:flex-row md:items-center gap-3 justify-between bg-card/50 p-4 rounded-xl border border-border/50"
                      >
                        <div className="min-w-0">
                          <div className="text-warm font-medium text-[15px]">
                            {drill.title}{" "}
                            <span className="text-xs text-warm-muted font-normal">· {drill.seconds} s</span>
                          </div>
                          {drill.focus && <div className="text-xs text-warm-muted mt-0.5">Targets: {drill.focus}</div>}
                          <p className="text-[14px] text-warm/85 leading-relaxed mt-1.5">{drill.prompt}</p>
                        </div>
                        <button
                          onClick={() => onStartDrill(drill)}
                          className="shrink-0 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition"
                        >
                          Do this drill
                        </button>
                      </div>
                    ))}
                  </div>
                </Section>
              )}

              <Section title="What you nailed" tone="success">
                <ul className="space-y-2">
                  {feedback.nailed.map((p, i) => (
                    <li key={i} className="flex gap-3 text-warm">
                      <span className="text-success mt-1">✓</span>
                      <span className="text-[15px] leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="What to improve" tone="amber">
                <ul className="space-y-2">
                  {feedback.improve.map((p, i) => (
                    <li key={i} className="flex gap-3 text-warm">
                      <span className="text-amber-soft mt-1">→</span>
                      <span className="text-[15px] leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="Ideal Answer Framework">
                <ol className="space-y-2">
                  {feedback.ideal_framework.map((p, i) => (
                    <li key={i} className="flex gap-3 text-warm">
                      <span className="text-warm-muted text-xs mt-1.5 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[15px] leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ol>
              </Section>

              <Section title="Improved Version" tone="success">
                <div className="bg-card/50 p-4 rounded-xl border border-border/50">
                  <p className="text-[15px] leading-relaxed text-warm italic">
                    "{feedback.improved_response}"
                  </p>
                </div>
              </Section>

              <Section title="Resources to Learn More">
                <div className="space-y-3">
                  {feedback.resources?.map((r, i) => (
                    <div key={i} className="flex flex-col gap-1 border-l-2 border-primary/30 pl-3">
                      <div className="flex items-center gap-2">
                        <span className="text-warm font-medium">{r.title}</span>
                        <span className="text-xs text-warm-muted uppercase tracking-wider">{r.type}</span>
                      </div>
                      <p className="text-[14px] text-warm/80 leading-relaxed">{r.description}</p>
                    </div>
                  ))}
                  {(!feedback.resources || feedback.resources.length === 0) && (
                    <p className="text-warm-muted text-sm italic">No specific resources recommended this time.</p>
                  )}
                </div>
              </Section>

              <div
                className="rounded-2xl p-6 border"
                style={{
                  background: "color-mix(in oklab, var(--color-warm) 6%, transparent)",
                  borderColor: "color-mix(in oklab, var(--color-warm) 18%, transparent)",
                }}
              >
                <div className="text-xs uppercase tracking-widest text-warm-muted mb-2">
                  Internalize
                </div>
                <p className="text-warm text-lg leading-snug font-light">
                  "{feedback.reframe}"
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {!isSessionReport && (
                  <>
                    <button
                      onClick={onTryAgain}
                      className="px-5 py-3 rounded-xl bg-secondary text-warm font-medium hover:bg-accent transition"
                    >
                      Try again (same question)
                    </button>
                    <button
                      onClick={onNext}
                      className="px-5 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
                    >
                      Next question
                    </button>
                  </>
                )}
                <button
                  onClick={onEnd}
                  className={
                    isSessionReport
                      ? "px-5 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
                      : "px-5 py-3 rounded-xl text-warm-muted hover:text-warm transition"
                  }
                >
                  {isSessionReport ? "Back to home" : "End session"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, unit, hint }: { label: string; value: string; unit: string; hint: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-warm-muted mb-1">{label}</div>
      <div className="text-2xl text-warm font-light tabular-nums">
        {value} <span className="text-xs text-warm-muted">{unit}</span>
      </div>
      <div className="text-[11px] text-warm-muted/70 mt-0.5">{hint}</div>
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
  children: React.ReactNode;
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

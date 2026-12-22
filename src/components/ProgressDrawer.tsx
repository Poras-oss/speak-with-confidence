import { useMemo } from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import type { SessionRecord } from "@/hooks/useSessionStore";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useT } from "@/i18n";

interface Props {
  open: boolean;
  sessions: SessionRecord[];
  onClose: () => void;
}

export function ProgressDrawer({ open, sessions, onClose }: Props) {
  const t = useT();
  // We need to reverse sessions so they are chronological (oldest first)
  const chronologicalSessions = useMemo(() => [...sessions].reverse(), [sessions]);

  // Baseline vs Recent
  const baselineCount = Math.min(3, chronologicalSessions.length);
  const baselineSessions = chronologicalSessions.slice(0, baselineCount);
  const recentSessions = chronologicalSessions.slice(-baselineCount);

  const calcAvg = (sessionList: SessionRecord[], key: keyof SessionRecord["feedback"]["scores"]) => {
    if (!sessionList.length) return 0;
    const sum = sessionList.reduce((acc, s) => acc + s.feedback.scores[key], 0);
    return sum / sessionList.length;
  };

  const calcOverall = (sessionList: SessionRecord[]) => {
    if (!sessionList.length) return 0;
    const sum = sessionList.reduce((acc, s) => {
      const { structure, clarity, completeness, confidence_estimate } = s.feedback.scores;
      return acc + (structure + clarity + completeness + confidence_estimate) / 4;
    }, 0);
    return sum / sessionList.length;
  };

  const getDeltaText = (baseline: number, recent: number) => {
    if (baseline === 0) return "";
    const diff = recent - baseline;
    const pct = (diff / baseline) * 100;
    if (pct > 0) return `+${pct.toFixed(1)}%`;
    if (pct < 0) return `${pct.toFixed(1)}%`;
    return "0%";
  };

  const getDeltaColor = (baseline: number, recent: number) => {
    if (baseline === 0 || recent === baseline) return "var(--color-warm-muted)";
    return recent > baseline ? "var(--color-success)" : "var(--color-destructive)";
  };

  // Chart Data
  const chartData = useMemo(() => {
    return chronologicalSessions.map((s, index) => {
      const { structure, clarity, completeness, confidence_estimate } = s.feedback.scores;
      return {
        name: t("Rep {number}", { number: index + 1 }),
        Structure: structure,
        Clarity: clarity,
        Completeness: completeness,
        Confidence: confidence_estimate,
        Overall: (structure + clarity + completeness + confidence_estimate) / 4,
      };
    });
  }, [chronologicalSessions, t]);

  const metrics = [
    { key: "structure" as const, label: t("Structure") },
    { key: "clarity" as const, label: t("Clarity") },
    { key: "completeness" as const, label: t("Completeness") },
    { key: "confidence_estimate" as const, label: t("Confidence") },
  ];

  // Competency scores come from spoken-session reports. Names are free text from
  // the model, so they are grouped case-insensitively.
  const competencyTrends = useMemo(() => {
    const byName = new Map<string, { name: string; scores: number[] }>();
    for (const s of chronologicalSessions) {
      for (const c of s.feedback.competencies ?? []) {
        const key = c.name.trim().toLowerCase();
        if (!key) continue;
        const entry = byName.get(key) ?? { name: c.name.trim(), scores: [] };
        entry.scores.push(c.score);
        byName.set(key, entry);
      }
    }
    return [...byName.values()]
      .map((e) => ({
        name: e.name,
        count: e.scores.length,
        first: e.scores[0],
        latest: e.scores[e.scores.length - 1],
        avg: e.scores.reduce((a, b) => a + b, 0) / e.scores.length,
      }))
      .sort((a, b) => b.count - a.count || a.avg - b.avg)
      .slice(0, 8);
  }, [chronologicalSessions]);

  const speakingTrend = useMemo(
    () =>
      chronologicalSessions
        .filter((s) => s.feedback.metrics && s.feedback.metrics.avgWpm !== null)
        .slice(-5)
        .map((s) => ({
          date: new Date(s.date).toLocaleDateString(),
          wpm: s.feedback.metrics!.avgWpm,
          fillers: s.feedback.metrics!.fillersPerMin,
        })),
    [chronologicalSessions],
  );

  const overallBaseline = calcOverall(baselineSessions);
  const overallRecent = calcOverall(recentSessions);

  // Hooks above must run on every render, so the closed state is handled here.
  if (!open) return null;

  return (
    <Sheet open={open} onOpenChange={(next) => !next && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-3xl p-0 gap-0 overflow-y-auto bg-card border-border [&>button]:hidden"
      >
        <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10">
          <SheetTitle className="text-warm text-lg font-medium">{t("Your progress")}</SheetTitle>
          <SheetDescription className="sr-only">{t("How your scores have changed across sessions.")}</SheetDescription>
          <button
            onClick={onClose}
            aria-label={t("Close")}
            className="text-warm-muted hover:text-warm transition text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {sessions.length < 2 ? (
            <div className="text-center py-20">
              <p className="text-warm-muted text-sm italic mb-2">{t("Not enough data to generate a report.")}</p>
              <p className="text-warm-muted/70 text-xs">{t("Complete at least 2 sessions to see your progress.")}</p>
            </div>
          ) : (
            <>
              {/* Summary Section */}
              <div className="mb-8">
                <h3 className="text-sm uppercase tracking-widest text-warm-muted mb-4">{t("Overall Trajectory")}</h3>
                <div className="bg-secondary/30 border border-border rounded-xl p-5 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-warm-muted uppercase tracking-wider mb-1">{t("Baseline (First {count})", { count: baselineCount })}</div>
                    <div className="text-3xl font-light text-warm">{overallBaseline.toFixed(1)}</div>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-[10px] text-warm-muted uppercase tracking-widest mb-1">{t("Improvement")}</span>
                    <span 
                      className="text-xl font-medium px-3 py-1 rounded-md"
                      style={{ 
                        color: getDeltaColor(overallBaseline, overallRecent),
                        background: `color-mix(in oklab, ${getDeltaColor(overallBaseline, overallRecent)} 15%, transparent)`
                      }}
                    >
                      {getDeltaText(overallBaseline, overallRecent)}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-warm-muted uppercase tracking-wider mb-1">{t("Recent (Last {count})", { count: baselineCount })}</div>
                    <div className="text-3xl font-light text-warm">{overallRecent.toFixed(1)}</div>
                  </div>
                </div>
              </div>

              {/* Detailed Metrics */}
              <div className="mb-10">
                <h3 className="text-sm uppercase tracking-widest text-warm-muted mb-4">{t("Metrics Breakdown")}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {metrics.map(({ key, label }) => {
                    const base = calcAvg(baselineSessions, key);
                    const recent = calcAvg(recentSessions, key);
                    return (
                      <div key={key} className="bg-card border border-border rounded-xl p-4 flex flex-col">
                        <div className="text-xs text-warm-muted uppercase tracking-wider mb-3">{label}</div>
                        <div className="flex items-end justify-between mt-auto">
                          <div>
                            <div className="text-[10px] text-warm-muted/60 mb-0.5">{t("Now")}</div>
                            <div className="text-xl text-warm font-medium">{recent.toFixed(1)}</div>
                          </div>
                          <div 
                            className="text-sm font-medium"
                            style={{ color: getDeltaColor(base, recent) }}
                          >
                            {getDeltaText(base, recent)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {competencyTrends.length > 0 && (
                <div className="mb-10">
                  <h3 className="text-sm uppercase tracking-widest text-warm-muted mb-4">{t("Competencies")}</h3>
                  <div className="bg-card border border-border rounded-xl p-5 space-y-3">
                    {competencyTrends.map((c) => (
                      <div key={c.name} className="flex items-center gap-3">
                        <span className="w-44 shrink-0 text-sm text-warm truncate">{c.name}</span>
                        <div className="flex-1 h-1.5 bg-input rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${c.latest * 10}%` }} />
                        </div>
                        <span className="text-xs text-warm tabular-nums w-10 text-right">{c.latest}/10</span>
                        <span
                          className="text-xs tabular-nums w-24 text-right"
                          style={{ color: c.count > 1 ? getDeltaColor(c.first, c.latest) : "var(--color-warm-muted)" }}
                        >
                          {c.count > 1
                            ? t("{change} over {count}", {
                                change: `${c.latest - c.first >= 0 ? "+" : ""}${c.latest - c.first}`,
                                count: c.count,
                              })
                            : t("1 session")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {speakingTrend.length > 0 && (
                <div className="mb-10">
                  <h3 className="text-sm uppercase tracking-widest text-warm-muted mb-4">{t("Speaking, last sessions")}</h3>
                  <div className="bg-card border border-border rounded-xl p-5">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-warm-muted uppercase tracking-wider">
                          <th className="font-normal pb-2">{t("Date")}</th>
                          <th className="font-normal pb-2 text-right">{t("Pace (words/min)")}</th>
                          <th className="font-normal pb-2 text-right">{t("Fillers per minute")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {speakingTrend.map((row, i) => (
                          <tr key={i} className="border-t border-border/40 text-warm">
                            <td className="py-2">{row.date}</td>
                            <td className="py-2 text-right tabular-nums">{row.wpm}</td>
                            <td className="py-2 text-right tabular-nums">{row.fillers ?? t("n/a")}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Chart */}
              <div>
                <h3 className="text-sm uppercase tracking-widest text-warm-muted mb-4">{t("Performance Over Time")}</h3>
                <div className="bg-card border border-border rounded-xl p-5 h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} vertical={false} />
                      <XAxis dataKey="name" stroke="var(--color-warm-muted)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                      <YAxis domain={[0, 10]} stroke="var(--color-warm-muted)" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "var(--color-card)", 
                          borderColor: "var(--color-border)",
                          borderRadius: "12px",
                          boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)"
                        }}
                        itemStyle={{ color: "var(--color-warm)" }}
                        labelStyle={{ color: "var(--color-warm-muted)", marginBottom: "4px" }}
                      />
                      <Legend iconType="circle" wrapperStyle={{ paddingTop: "20px", fontSize: "12px", color: "var(--color-warm-muted)" }} />
                      <Line type="monotone" dataKey="Overall" name={t("Overall")} stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="Structure" name={t("Structure")} stroke="var(--color-you)" strokeWidth={2} strokeOpacity={0.6} dot={false} />
                      <Line type="monotone" dataKey="Clarity" name={t("Clarity")} stroke="var(--color-success)" strokeWidth={2} strokeOpacity={0.6} dot={false} />
                      <Line type="monotone" dataKey="Completeness" name={t("Completeness")} stroke="var(--color-amber-soft)" strokeWidth={2} strokeOpacity={0.6} dot={false} />
                      <Line type="monotone" dataKey="Confidence" name={t("Confidence")} stroke="var(--color-warm-muted)" strokeWidth={2} strokeOpacity={0.6} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

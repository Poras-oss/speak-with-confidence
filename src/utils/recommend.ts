// Picks what to practise next from recent reports: the weakest area, and a drill
// for it when the latest report offers one.
import type { Drill } from "@/hooks/useGroqAI";
import type { SessionRecord } from "@/hooks/useSessionStore";

export interface Recommendation {
  /** Name of the weakest area, e.g. "Conflict resolution" or "Structure". */
  area: string;
  /** Average score out of 10 for that area across `sessionCount` recent sessions. */
  score: number;
  sessionCount: number;
  /** A drill to do next, with the report it belongs to. */
  drill?: { drill: Drill; reportId: string };
  /** The most recent report, for a closer look. */
  latestReportId: string;
}

const RECENT = 5;

const SCORE_NAMES: Record<string, string> = {
  structure: "Structure",
  clarity: "Clarity",
  completeness: "Completeness",
  confidence_estimate: "Confidence",
};

/** `sessions` is newest first, as the session store keeps it. */
export function recommendNext(sessions: SessionRecord[]): Recommendation | null {
  const recent = sessions.filter((s) => s.feedback?.scores).slice(0, RECENT);
  if (recent.length === 0) return null;

  // Competencies are named by the model, so group them case-insensitively.
  const areas = new Map<string, { name: string; scores: number[] }>();
  const add = (name: string, score: number) => {
    const key = name.trim().toLowerCase();
    if (!key || !Number.isFinite(score)) return;
    const entry = areas.get(key) ?? { name: name.trim(), scores: [] };
    entry.scores.push(score);
    areas.set(key, entry);
  };
  for (const s of recent) for (const c of s.feedback.competencies ?? []) add(c.name, c.score);
  // Without competency scores (timed answers only), fall back to the four core scores.
  if (areas.size === 0) {
    for (const s of recent)
      for (const [key, label] of Object.entries(SCORE_NAMES))
        add(label, s.feedback.scores[key as keyof typeof s.feedback.scores]);
  }
  if (areas.size === 0) return null;

  const weakest = [...areas.values()]
    .map((a) => ({
      name: a.name,
      count: a.scores.length,
      avg: a.scores.reduce((x, y) => x + y, 0) / a.scores.length,
    }))
    .sort((a, b) => a.avg - b.avg)[0];

  const withDrills = recent.find((s) => s.feedback.drills?.length);
  let drill: Recommendation["drill"];
  if (withDrills) {
    const drills = withDrills.feedback.drills!;
    const needle = weakest.name.toLowerCase();
    const matching = drills.find((d) => `${d.focus} ${d.title}`.toLowerCase().includes(needle));
    drill = { drill: matching ?? drills[0], reportId: withDrills.id };
  }

  return {
    area: weakest.name,
    score: Math.round(weakest.avg * 10) / 10,
    sessionCount: weakest.count,
    drill,
    latestReportId: recent[0].id,
  };
}

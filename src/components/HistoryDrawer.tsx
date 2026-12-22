import type { SessionRecord } from "@/hooks/useSessionStore";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { DRILL_MODE, MODES } from "@/config/modes";
import { useT } from "@/i18n";

const modeName = (id: string) =>
  id === "drill" ? DRILL_MODE.name : (MODES.find((m) => m.id === id)?.name ?? id);

interface Props {
  open: boolean;
  sessions: SessionRecord[];
  onClose: () => void;
  onOpenReport: (id: string) => void;
}

export function HistoryDrawer({ open, sessions, onClose, onOpenReport }: Props) {
  const t = useT();
  if (!open) return null;

  const avg = (k: keyof SessionRecord["feedback"]["scores"]) => {
    if (!sessions.length) return 0;
    const sum = sessions.reduce((acc, s) => acc + s.feedback.scores[k], 0);
    return (sum / sessions.length).toFixed(1);
  };

  return (
    <Sheet open={open} onOpenChange={(next) => !next && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-2xl p-0 gap-0 overflow-y-auto bg-card border-border [&>button]:hidden"
      >
        <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-card z-10">
          <SheetTitle className="text-warm text-lg font-medium">{t("Your sessions")}</SheetTitle>
          <SheetDescription className="sr-only">
            {t("Past sessions. Open one to read its report.")}
          </SheetDescription>
          <button
            onClick={onClose}
            aria-label={t("Close")}
            className="text-warm-muted hover:text-warm transition text-xl"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {sessions.length === 0 ? (
            <p className="text-warm-muted text-sm italic">
              {t("No sessions yet. Start your first rep.")}
            </p>
          ) : (
            <>
              <div className="grid grid-cols-4 gap-3 mb-6">
                <Stat label={t("Sessions")} value={sessions.length} />
                <Stat label={t("Structure")} value={avg("structure")} />
                <Stat label={t("Clarity")} value={avg("clarity")} />
                <Stat label={t("Confidence")} value={avg("confidence_estimate")} />
              </div>

              <div className="space-y-3">
                {sessions.map((s) => {
                  const avgScore =
                    (s.feedback.scores.structure +
                      s.feedback.scores.clarity +
                      s.feedback.scores.completeness +
                      s.feedback.scores.confidence_estimate) /
                    4;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onOpenReport(s.id)}
                      className="group block w-full text-left border border-border rounded-xl p-4 hover:border-warm/30 hover:bg-accent/20 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="text-[10px] uppercase tracking-widest text-warm-muted">
                          {new Date(s.date).toLocaleString()} · {t(modeName(s.mode))}
                        </div>
                        <div
                          className="text-sm tabular-nums font-medium px-2 py-0.5 rounded"
                          style={{
                            color: avgScore >= 7 ? "var(--color-success)" : avgScore >= 5 ? "var(--color-amber-soft)" : "var(--color-destructive)",
                            background: "color-mix(in oklab, currentColor 12%, transparent)",
                          }}
                        >
                          {avgScore.toFixed(1)}
                        </div>
                      </div>
                      <p className="text-warm text-sm leading-snug whitespace-pre-line line-clamp-3">
                        {s.question}
                      </p>
                      <span className="mt-2 inline-block text-xs text-warm-muted group-hover:text-primary transition">
                        {t("Open report →")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-secondary/50 rounded-lg p-3 text-center">
      <div className="text-warm text-lg font-medium tabular-nums">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-warm-muted mt-1">{label}</div>
    </div>
  );
}

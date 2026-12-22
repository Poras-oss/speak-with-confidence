// Saves a spoken session turn by turn, so a crash, closed tab or failed report
// never loses the conversation. The latest draft lives in localStorage; signed-in
// users also get a copy in Supabase (table `session_drafts`, see the migration).
import { supabase } from "./supabase";
import type { TurnRecord } from "./speechMetrics";
import type { ReportKind } from "@/config/prompts";

export interface SessionDraft {
  id: string;
  kind: ReportKind;
  mode: string;
  /** Session context shown on the report and sent to the report model. */
  label: string;
  startedAt: number;
  updatedAt: number;
  turns: TurnRecord[];
  /** What the session was built to test, for the report. Kept in this browser only. */
  notes?: string;
}

const STORAGE_KEY = "mockaloud:liveSession";
const hasSupabase = !!import.meta.env.VITE_SUPABASE_URL;

let remoteTimer: ReturnType<typeof setTimeout> | null = null;
let remoteDisabled = false;

export function saveDraft(draft: SessionDraft, userId?: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Storage full or blocked. The remote copy below may still succeed.
  }
  if (!userId || !hasSupabase || remoteDisabled) return;
  // Batch quick successive turns into one write.
  if (remoteTimer) clearTimeout(remoteTimer);
  remoteTimer = setTimeout(async () => {
    try {
      const { error } = await supabase.from("session_drafts").upsert({
        id: draft.id,
        user_id: userId,
        kind: draft.kind,
        mode: draft.mode,
        label: draft.label,
        started_at: draft.startedAt,
        turns: draft.turns,
        updated_at: new Date(draft.updatedAt).toISOString(),
      });
      if (error) {
        // Most likely the migration has not been applied. Stop retrying this session.
        console.warn("[draft] Remote save unavailable, keeping local copy only:", error.message);
        remoteDisabled = true;
      }
    } catch (e) {
      console.warn("[draft] Remote save failed:", e);
    }
  }, 1500);
}

export function loadDraft(): SessionDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw) as SessionDraft;
    const hasAnswer = Array.isArray(draft.turns) && draft.turns.some((t) => t.role === "user");
    return hasAnswer ? draft : null;
  } catch {
    return null;
  }
}

export function clearDraft(userId?: string) {
  if (typeof window === "undefined") return;
  let id: string | undefined;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    id = raw ? (JSON.parse(raw) as SessionDraft).id : undefined;
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
  if (remoteTimer) clearTimeout(remoteTimer);
  remoteTimer = null;
  if (id && userId && hasSupabase && !remoteDisabled) {
    void supabase
      .from("session_drafts")
      .delete()
      .eq("id", id)
      .then(({ error }) => {
        if (error) console.warn("[draft] Could not remove remote draft:", error.message);
      });
  }
}

export function draftToTranscript(
  draft: Pick<SessionDraft, "turns">,
  userLabel: string,
  otherLabel: string,
) {
  return draft.turns
    .map((t) => `${t.role === "user" ? userLabel : otherLabel}: ${t.content}`)
    .join("\n\n");
}

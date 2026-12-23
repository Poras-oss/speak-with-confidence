// Saves a spoken session turn by turn, so a crash, closed tab or failed report
// never loses the conversation. The latest draft lives in localStorage; signed-in
// users also get a copy in the database (table `drafts`).
import { saveRemoteDraft } from "@/server/account.functions";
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

let remoteTimer: ReturnType<typeof setTimeout> | null = null;

export function saveDraft(draft: SessionDraft, userId?: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Storage full or blocked. The remote copy below may still succeed.
  }
  if (!userId) return;
  // Batch quick successive turns into one write.
  if (remoteTimer) clearTimeout(remoteTimer);
  remoteTimer = setTimeout(async () => {
    try {
      // `notes` stay in this browser.
      await saveRemoteDraft({ data: { draft: JSON.stringify({ ...draft, notes: undefined }) } });
    } catch (e) {
      console.warn("[draft] Remote save failed, keeping the local copy:", e);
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
  let had = false;
  try {
    had = localStorage.getItem(STORAGE_KEY) !== null;
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
  if (remoteTimer) clearTimeout(remoteTimer);
  remoteTimer = null;
  if (had && userId) {
    saveRemoteDraft({ data: { draft: null } }).catch((e) =>
      console.warn("[draft] Could not remove the remote copy:", e),
    );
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

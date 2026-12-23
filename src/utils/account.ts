// The browser's side of the account: plan, saved history and price.
import type { SessionRecord } from "@/hooks/useSessionStore";
import type { Price } from "@/config/pricing";
import {
  deleteSessions,
  getAccount,
  getVisitorPrice,
  listSessions,
  saveSession,
} from "@/server/account.functions";

export interface UserProfile {
  plan: "free" | "premium";
  /** When Premium ends, in milliseconds. 0 when it was never bought. */
  premiumUntil: number;
}

export const FREE_PROFILE: UserProfile = { plan: "free", premiumUntil: 0 };

export async function getUserProfile(): Promise<UserProfile> {
  try {
    const { premiumUntil } = await getAccount();
    return { plan: premiumUntil > Date.now() ? "premium" : "free", premiumUntil };
  } catch (e) {
    console.error("[account] Could not load the plan:", e);
    return FREE_PROFILE;
  }
}

/** Saved sessions, newest first. Null when they could not be loaded. */
export async function fetchSessionHistory(): Promise<SessionRecord[] | null> {
  try {
    return (await listSessions()).map((s) => ({
      ...s,
      feedback: JSON.parse(s.feedback),
      inAccount: true,
    }));
  } catch (e) {
    console.error("[account] Could not load history:", e);
    return null;
  }
}

/** Resolves true once the session is stored in the account. */
export async function insertSessionRecord(s: SessionRecord): Promise<boolean> {
  try {
    await saveSession({
      data: {
        id: s.id,
        date: s.date,
        mode: s.mode,
        question: s.question,
        transcript: s.transcript,
        durationSec: s.durationSec,
        feedback: JSON.stringify(s.feedback),
      },
    });
    return true;
  } catch (e) {
    console.error("[account] Could not save the session:", e);
    return false;
  }
}

export async function deleteSessionHistory(): Promise<void> {
  try {
    await deleteSessions();
  } catch (e) {
    console.error("[account] Could not delete history:", e);
  }
}

let cached: Promise<Price> | null = null;

/** The Premium price for this visitor's country. Asked once per visit in the browser. */
export function visitorPrice(): Promise<Price> {
  if (typeof window === "undefined") return getVisitorPrice();
  cached ??= getVisitorPrice().catch((e) => {
    cached = null;
    throw e;
  });
  return cached;
}

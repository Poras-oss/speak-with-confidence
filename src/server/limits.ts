// Server-side usage metering for requests that spend the server's own API keys.
//
// Who is counted:
//   - a signed-in user, when their Clerk session is valid (see session.ts), otherwise
//   - the caller's IP address.
// Requests made with the user's own API key never reach this module.
//
// Counts live in the D1 table `usage_daily`. If the database cannot be reached they
// fall back to memory, which each server instance keeps for itself: a soft brake only.
//
// Configuration (server env):
//   USAGE_LIMITS=off        disable metering entirely
//   FREE_DAILY_CHAT=250     model requests per day on the free plan
//   FREE_DAILY_STT=200      transcribed speech segments per day on the free plan
import { getRequest } from "@tanstack/react-start/server";
import { db } from "./db";
import { premiumUntil } from "./premium";
import { getSignedInUserId } from "./session";
import { visitorIp } from "./visitor";

export type UsageKind = "chat" | "stt";

export interface UsageCount {
  used: number;
  limit: number;
}

export interface LimitResult {
  ok: boolean;
  error?: string;
  /** Today's count for the caller, when the request was metered. */
  usage?: UsageCount;
}

// A 15-minute spoken interview uses roughly 60 model requests (including replies
// prepared early and discarded) and 40 speech segments, so the defaults allow
// about three full interviews a day.
const DEFAULTS: Record<UsageKind, number> = { chat: 250, stt: 200 };
const ENV_NAME: Record<UsageKind, string> = { chat: "FREE_DAILY_CHAT", stt: "FREE_DAILY_STT" };

export const LIMIT_REACHED_MESSAGE =
  "Daily free limit reached. Upgrade to Premium, add your own API key in Settings, or come back tomorrow.";

function dailyLimit(kind: UsageKind): number {
  const raw = Number(process.env[ENV_NAME[kind]]);
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : DEFAULTS[kind];
}

// Fallback counters, keyed by "day|subject|kind".
const memory = new Map<string, number>();

async function resolveSubject(): Promise<{ subject: string; userId: string | null }> {
  try {
    const userId = await getSignedInUserId(getRequest());
    if (userId) return { subject: `user:${userId}`, userId };
  } catch (e) {
    console.warn("[limits] Could not read the session, counting by IP address:", e);
  }
  return { subject: `ip:${visitorIp()}`, userId: null };
}

async function isPremium(userId: string): Promise<boolean> {
  try {
    return (await premiumUntil(userId)) > Date.now();
  } catch (e) {
    console.error("[limits] Could not read the user's plan:", e);
    return false;
  }
}

/** Adds one to today's counter and returns the new value. */
async function countUse(day: string, subject: string, kind: UsageKind): Promise<number> {
  const row = await db()
    .prepare(
      `INSERT INTO usage_daily (day, subject, kind, count) VALUES (?, ?, ?, 1)
       ON CONFLICT (day, subject, kind) DO UPDATE SET count = count + 1 RETURNING count`,
    )
    .bind(day, subject, kind)
    .first<{ count: number }>();
  if (!row) throw new Error("No count returned.");
  // Counters are only needed on the day itself. Clear old ones now and then.
  if (row.count === 1 && Math.random() < 0.05) {
    await db().prepare("DELETE FROM usage_daily WHERE day < ?").bind(day).run();
  }
  return row.count;
}

/**
 * Counts one unit of usage and reports whether the caller is still within the
 * free daily allowance. Never throws: if metering itself fails, the request is
 * allowed so an outage here cannot take the product down.
 */
export async function enforceUsageLimit(kind: UsageKind): Promise<LimitResult> {
  if ((process.env.USAGE_LIMITS || "").toLowerCase() === "off") return { ok: true };

  try {
    const { subject, userId } = await resolveSubject();
    // Premium is only honoured for identities the server has verified.
    if (userId && (await isPremium(userId))) return { ok: true };

    const limit = dailyLimit(kind);
    const day = new Date().toISOString().slice(0, 10);

    try {
      const used = await countUse(day, subject, kind);
      const usage = { used: Math.min(used, limit), limit };
      return used > limit
        ? { ok: false, error: LIMIT_REACHED_MESSAGE, usage }
        : { ok: true, usage };
    } catch (e) {
      console.error("[limits] Database unavailable, counting in memory instead:", e);
    }

    const key = `${day}|${subject}|${kind}`;
    const count = (memory.get(key) ?? 0) + 1;
    memory.set(key, count);
    if (memory.size > 5000) {
      // Drop counters from previous days.
      for (const k of memory.keys()) if (!k.startsWith(day)) memory.delete(k);
    }
    const usage = { used: Math.min(count, limit), limit };
    return count > limit ? { ok: false, error: LIMIT_REACHED_MESSAGE, usage } : { ok: true, usage };
  } catch (e) {
    console.error("[limits] Metering failed, allowing request:", e);
    return { ok: true };
  }
}

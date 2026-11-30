// Server-side usage metering for requests that spend the server's own API keys.
//
// Who is counted:
//   - a signed-in user, when Clerk can verify the session on the server
//     (needs CLERK_SECRET_KEY and the Clerk request middleware), otherwise
//   - the caller's IP address.
// Requests made with the user's own API key never reach this module.
//
// Where counts live:
//   - Supabase, through the atomic `increment_usage` function (see the
//     usage_daily migration). Set SUPABASE_SERVICE_ROLE_KEY on the server so
//     clients cannot edit their own counters.
//   - If that is unavailable, an in-memory map. On serverless hosts this resets
//     often, so treat it as a soft brake rather than real enforcement.
//
// Configuration (server env):
//   USAGE_LIMITS=off        disable metering entirely
//   FREE_DAILY_CHAT=250     model requests per day on the free plan
//   FREE_DAILY_STT=200      transcribed speech segments per day on the free plan
import { auth } from "@clerk/tanstack-react-start/server";
import { getRequestIP } from "@tanstack/react-start/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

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

let client: SupabaseClient | null | undefined;
function supabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  client = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
  return client;
}

// Fallback counters, keyed by "day|subject|kind".
const memory = new Map<string, number>();
let remoteBroken = false;

async function resolveSubject(): Promise<{ subject: string; userId: string | null }> {
  try {
    const session = await auth();
    if (session?.userId) return { subject: `user:${session.userId}`, userId: session.userId };
  } catch {
    // Clerk is not configured on the server; fall back to the IP address.
  }
  let ip: string | undefined;
  try {
    ip = getRequestIP({ xForwardedFor: true });
  } catch {
    ip = undefined;
  }
  return { subject: `ip:${ip || "unknown"}`, userId: null };
}

async function isPremium(userId: string): Promise<boolean> {
  const db = supabase();
  if (!db) return false;
  try {
    const { data } = await db
      .from("user_profiles")
      .select("plan")
      .eq("user_id", userId)
      .maybeSingle();
    return data?.plan === "premium";
  } catch {
    return false;
  }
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

    const db = supabase();
    if (db && !remoteBroken) {
      const { data, error } = await db.rpc("increment_usage", {
        p_subject: subject,
        p_day: day,
        p_kind: kind,
      });
      if (!error && typeof data === "number") {
        const usage = { used: Math.min(data, limit), limit };
        return data > limit
          ? { ok: false, error: LIMIT_REACHED_MESSAGE, usage }
          : { ok: true, usage };
      }
      console.warn(
        "[limits] Usage table unavailable, counting in memory instead:",
        error?.message || "unexpected response",
      );
      remoteBroken = true;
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

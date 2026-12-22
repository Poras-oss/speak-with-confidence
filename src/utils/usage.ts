// What the server last reported about today's free allowance, kept so the app can
// show how much is left and react the moment a limit is hit.
//
// The server only reports usage for requests it meters: ones made with its own
// keys by someone who is not on Premium. With no report, nothing is shown.
import { useEffect, useState } from "react";

export type UsageKind = "chat" | "stt";

export interface UsageCount {
  used: number;
  limit: number;
}

export interface UsageSnapshot {
  /** UTC day the counts belong to (the server resets them daily). */
  day: string;
  chat?: UsageCount;
  stt?: UsageCount;
}

// A full spoken interview uses roughly this many metered requests of each kind
// (see src/server/limits.ts).
const PER_SESSION: Record<UsageKind, number> = { chat: 60, stt: 40 };

const STORAGE_KEY = "mockaloud:usage";
const today = () => new Date().toISOString().slice(0, 10);

let snapshot: UsageSnapshot | null = null;
let loaded = false;
const usageListeners = new Set<() => void>();
const limitListeners = new Set<() => void>();

function load(): UsageSnapshot | null {
  if (loaded || typeof window === "undefined") return snapshot;
  loaded = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as UsageSnapshot) : null;
    snapshot = parsed && parsed.day === today() ? parsed : null;
  } catch {
    snapshot = null;
  }
  return snapshot;
}

export function isUsageCount(value: unknown): value is UsageCount {
  const v = value as UsageCount | null;
  return !!v && Number.isFinite(v.used) && Number.isFinite(v.limit) && v.limit > 0;
}

/** Store the count the server returned with a metered request. */
export function recordUsage(kind: UsageKind, count: unknown) {
  if (typeof window === "undefined" || !isUsageCount(count)) return;
  const day = today();
  const base = load();
  snapshot = { ...(base && base.day === day ? base : {}), day, [kind]: count };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Storage full or blocked: the count is still shown for this visit.
  }
  usageListeners.forEach((fn) => fn());
}

/** Reads the counts from a streamed response's headers. */
export function recordUsageFromHeaders(kind: UsageKind, headers: Headers) {
  const used = Number(headers.get("X-Usage-Used"));
  const limit = Number(headers.get("X-Usage-Limit"));
  if (headers.has("X-Usage-Used")) recordUsage(kind, { used, limit });
}

/** Tell the app a request was refused because today's allowance ran out. */
export function reportLimitHit() {
  limitListeners.forEach((fn) => fn());
}

export function onLimitHit(listener: () => void): () => void {
  limitListeners.add(listener);
  return () => {
    limitListeners.delete(listener);
  };
}

export function useUsage(): UsageSnapshot | null {
  const [value, setValue] = useState<UsageSnapshot | null>(null);
  useEffect(() => {
    const sync = () => setValue(load());
    sync();
    usageListeners.add(sync);
    return () => {
      usageListeners.delete(sync);
    };
  }, []);
  return value;
}

export interface Allowance {
  /** Whole spoken interviews that still fit in today's allowance. */
  sessionsLeft: number;
  /** At least one of the daily limits has been reached. */
  exhausted: boolean;
}

export function allowanceFrom(usage: UsageSnapshot | null): Allowance | null {
  if (!usage) return null;
  const kinds = (["chat", "stt"] as const).filter((k) => usage[k]);
  if (kinds.length === 0) return null;
  let sessionsLeft = Infinity;
  let exhausted = false;
  for (const kind of kinds) {
    const { used, limit } = usage[kind]!;
    const left = Math.max(0, limit - used);
    if (left === 0) exhausted = true;
    sessionsLeft = Math.min(sessionsLeft, Math.floor(left / PER_SESSION[kind]));
  }
  return { sessionsLeft, exhausted };
}

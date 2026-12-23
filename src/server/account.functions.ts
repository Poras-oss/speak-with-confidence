// Everything the browser can ask about an account. The user always comes from the
// verified session, never from what the browser sends.
import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { priceFor } from "@/config/pricing";
import { db } from "./db";
import { createOrder, premiumUntil, settleOrders } from "./premium";
import { getSignedInUserId } from "./session";
import { visitorCountry } from "./visitor";

const MAX_JSON = 500_000;
const KEEP_SESSIONS = 200;

export interface StoredSession {
  id: string;
  date: number;
  mode: string;
  question: string;
  transcript: string;
  durationSec: number;
  /** The report, as JSON. */
  feedback: string;
}

async function requireUser(): Promise<string> {
  const userId = await getSignedInUserId(getRequest());
  if (!userId) throw new Error("Please sign in.");
  return userId;
}

function text(value: unknown, max: number): string {
  if (typeof value !== "string" || value.length > max) throw new Error("Invalid input.");
  return value;
}

export const getVisitorPrice = createServerFn({ method: "GET" }).handler(async () =>
  priceFor(visitorCountry()),
);

export const getAccount = createServerFn({ method: "GET" }).handler(async () => {
  const userId = await requireUser();
  await settleOrders(userId);
  return { premiumUntil: await premiumUntil(userId) };
});

export const startCheckout = createServerFn({ method: "POST" }).handler(async () =>
  createOrder(await requireUser()),
);

export const listSessions = createServerFn({ method: "GET" }).handler(async () => {
  const userId = await requireUser();
  const { results } = await db()
    .prepare(
      `SELECT id, date, mode, question, transcript, duration_sec AS durationSec, feedback
       FROM sessions WHERE user_id = ? ORDER BY date DESC LIMIT ?`,
    )
    .bind(userId, KEEP_SESSIONS)
    .all();
  return results as unknown as StoredSession[];
});

export const saveSession = createServerFn({ method: "POST" })
  .inputValidator((s: StoredSession): StoredSession => {
    if (!Number.isFinite(s?.date) || !Number.isFinite(s?.durationSec)) throw new Error("Invalid input.");
    return {
      id: text(s.id, 100),
      date: Math.round(s.date),
      mode: text(s.mode, 200),
      question: text(s.question, 50_000),
      transcript: text(s.transcript, MAX_JSON),
      durationSec: Math.round(s.durationSec),
      feedback: text(s.feedback, MAX_JSON),
    };
  })
  .handler(async ({ data: s }) => {
    const userId = await requireUser();
    await db().batch([
      db()
        .prepare(
          `INSERT INTO sessions (id, user_id, date, mode, question, transcript, duration_sec, feedback)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (user_id, id) DO NOTHING`,
        )
        .bind(s.id, userId, s.date, s.mode, s.question, s.transcript, s.durationSec, s.feedback),
      // The app shows the latest 200, so older ones are not kept.
      db()
        .prepare(
          `DELETE FROM sessions WHERE user_id = ?1 AND id NOT IN
             (SELECT id FROM sessions WHERE user_id = ?1 ORDER BY date DESC LIMIT ?2)`,
        )
        .bind(userId, KEEP_SESSIONS),
    ]);
    return { ok: true };
  });

export const deleteSessions = createServerFn({ method: "POST" }).handler(async () => {
  const userId = await requireUser();
  await db().prepare("DELETE FROM sessions WHERE user_id = ?").bind(userId).run();
  return { ok: true };
});

/** Saves the session in progress, or removes it when `draft` is null. */
export const saveRemoteDraft = createServerFn({ method: "POST" })
  .inputValidator((d: { draft: string | null }) => ({
    draft: d?.draft === null ? null : text(d?.draft, MAX_JSON),
  }))
  .handler(async ({ data }) => {
    const userId = await requireUser();
    const statement =
      data.draft === null
        ? db().prepare("DELETE FROM drafts WHERE user_id = ?").bind(userId)
        : db()
            .prepare(
              `INSERT INTO drafts (user_id, draft, updated_at) VALUES (?1, ?2, ?3)
               ON CONFLICT (user_id) DO UPDATE SET draft = ?2, updated_at = ?3`,
            )
            .bind(userId, data.draft, Date.now());
    await statement.run();
    return { ok: true };
  });

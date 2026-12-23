// Who has Premium, and turning it on once Razorpay says an order is paid.
import { PREMIUM_DAYS, priceFor } from "@/config/pricing";
import { db } from "./db";
import { visitorCountry } from "./visitor";

const DAY_MS = 24 * 60 * 60 * 1000;
/** Unpaid orders are checked again for this long, in case the buyer closed the page. */
const RECHECK_MS = 3 * DAY_MS;

export async function premiumUntil(userId: string): Promise<number> {
  const row = await db()
    .prepare("SELECT premium_until FROM profiles WHERE user_id = ?")
    .bind(userId)
    .first<{ premium_until: number }>();
  return row?.premium_until ?? 0;
}

async function razorpay(path: string, body?: unknown) {
  const id = import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!id || !secret) {
    console.error("[premium] RAZORPAY_KEY_SECRET is not set.");
    // Shown to the buyer as is, and translated in the app.
    throw new Error("Premium isn't on sale yet. Please check back soon.");
  }
  const res = await fetch(`https://api.razorpay.com/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(8000),
  });
  const data = (await res.json()) as {
    id: string;
    status: string;
    error?: { description?: string };
  };
  if (!res.ok) throw new Error(`Razorpay ${res.status}: ${data.error?.description ?? "failed"}`);
  return data;
}

/** Starts a payment. The price comes from the buyer's country, never from the browser. */
export async function createOrder(userId: string) {
  const country = visitorCountry();
  const { amount, currency } = priceFor(country);
  const order = await razorpay("orders", {
    amount,
    currency,
    receipt: `p_${Date.now().toString(36)}_${userId.slice(-8)}`,
    notes: { userId, plan: "premium" },
  });
  await db()
    .prepare(
      "INSERT INTO payments (order_id, user_id, amount, currency, country, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .bind(order.id, userId, amount, currency, country, Date.now())
    .run();
  return { orderId: order.id, amount, currency };
}

/**
 * Adds 30 days, after any days still left. Both statements run as one transaction
 * and only act on an unpaid order, so checking twice never adds the days twice.
 */
async function markPaid(orderId: string) {
  const now = Date.now();
  const length = PREMIUM_DAYS * DAY_MS;
  await db().batch([
    db()
      .prepare(
        `INSERT INTO profiles (user_id, premium_until, updated_at)
         SELECT user_id, ?1 + ?2, ?1 FROM payments WHERE order_id = ?3 AND status = 'created'
         ON CONFLICT (user_id) DO UPDATE SET
           premium_until = max(profiles.premium_until, ?1) + ?2, updated_at = ?1`,
      )
      .bind(now, length, orderId),
    db()
      .prepare("UPDATE payments SET status = 'paid', paid_at = ? WHERE order_id = ? AND status = 'created'")
      .bind(now, orderId),
  ]);
}

/** Asks Razorpay about this user's recent unpaid orders and turns Premium on for paid ones. */
export async function settleOrders(userId: string) {
  const { results } = await db()
    .prepare(
      `SELECT order_id FROM payments WHERE user_id = ? AND status = 'created' AND created_at > ?
       ORDER BY created_at DESC LIMIT 5`,
    )
    .bind(userId, Date.now() - RECHECK_MS)
    .all<{ order_id: string }>();
  await Promise.all(
    results.map(async ({ order_id }) => {
      try {
        const order = await razorpay(`orders/${encodeURIComponent(order_id)}`);
        if (order.status === "paid") await markPaid(order_id);
      } catch (e) {
        // Tried again the next time the account is loaded.
        console.error("[premium] Could not check an order:", e);
      }
    }),
  );
}

// Product analytics (PostHog). Loaded in the browser only, and only on the real
// site, so local development and the old addresses do not pollute the data.
//
// Never send what people say, their questions, reports or resume: only which
// feature was used and how it went.
import type { PostHog } from "posthog-js";
import { isIndexableHost } from "@/config/brand";

// A PostHog project key is public: it can only send events, not read data.
const POSTHOG_KEY =
  (import.meta.env.VITE_POSTHOG_KEY as string | undefined) ||
  "phc_w5axiDKWxzTSBRBUBSwKkrXNyMnUrfcEySwjNTK2NzCa";
const POSTHOG_HOST =
  (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || "https://us.i.posthog.com";

/** Every custom event the app sends. The PostHog dashboards use these names. */
export type AnalyticsEvent =
  | "practice_started"
  | "practice_abandoned"
  | "practice_finished"
  | "report_ready"
  | "report_failed"
  | "daily_limit_reached"
  | "signed_up"
  | "upgrade_viewed"
  | "checkout_started"
  | "checkout_dismissed"
  | "checkout_failed"
  | "payment_completed"
  | "premium_activated"
  | "premium_activation_delayed";

let started = false;
let failed = false;
let client: PostHog | null = null;
// Calls made before the library has loaded, replayed in order once it has.
let waiting: ((posthog: PostHog) => void)[] = [];

function withClient(run: (posthog: PostHog) => void) {
  if (typeof window === "undefined" || failed || !isIndexableHost(window.location.host)) return;
  if (client) run(client);
  else waiting.push(run);
}

export async function startAnalytics(): Promise<void> {
  if (started || typeof window === "undefined") return;
  if (!isIndexableHost(window.location.host)) return;
  started = true;
  try {
    // Loaded on demand so it stays out of the first bundle.
    const { default: posthog } = await import("posthog-js");
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      // Counts a page view on every route change, not only the first load.
      defaults: "2025-05-24",
      person_profiles: "identified_only",
      // Replays show layout and clicks only. The screen holds transcripts and reports.
      session_recording: { maskAllInputs: true, maskTextSelector: "*" },
    });
    client = posthog;
    waiting.forEach((run) => run(posthog));
  } catch {
    // Blocked or offline: the app works the same without analytics.
    failed = true;
  }
  waiting = [];
}

export function track(event: AnalyticsEvent, properties?: Record<string, string | number>) {
  withClient((posthog) => posthog.capture(event, properties));
}

const NEW_ACCOUNT_MS = 10 * 60 * 1000;

/** Ties this browser's activity to a signed-in account, by id only. */
export function identifyUser(userId: string, createdAt: Date | null) {
  withClient((posthog) => {
    posthog.identify(userId);
    // Accounts are created in Clerk's window, so a new one is recognised by its age.
    const flag = `mockaloud:signedUp:${userId}`;
    try {
      if (!createdAt || Date.now() - createdAt.getTime() > NEW_ACCOUNT_MS) return;
      if (localStorage.getItem(flag)) return;
      localStorage.setItem(flag, "1");
    } catch {
      return;
    }
    posthog.capture("signed_up");
  });
}

/** After signing out, later activity must not count towards the previous account. */
export function forgetUser() {
  withClient((posthog) => {
    if (posthog.get_property("$user_state") === "identified") posthog.reset();
  });
}

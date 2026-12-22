// Product analytics (PostHog). Loaded in the browser only, and only on the real
// site, so local development and the old addresses do not pollute the data.
import { isIndexableHost } from "@/config/brand";

// A PostHog project key is public: it can only send events, not read data.
const POSTHOG_KEY =
  (import.meta.env.VITE_POSTHOG_KEY as string | undefined) ||
  "phc_BxicbELt9zJPKaA6JcTkht3Uz3hfaiwL85LfB8Zc3xKa";
const POSTHOG_HOST =
  (import.meta.env.VITE_POSTHOG_HOST as string | undefined) || "https://us.i.posthog.com";

let started = false;

export async function startAnalytics(): Promise<void> {
  if (started || typeof window === "undefined") return;
  if (!isIndexableHost(window.location.host)) return;
  started = true;
  // Loaded on demand so it stays out of the first bundle.
  const { default: posthog } = await import("posthog-js");
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    // Counts a page view on every route change, not only the first load.
    defaults: "2025-05-24",
    person_profiles: "identified_only",
  });
}

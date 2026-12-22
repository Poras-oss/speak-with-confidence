// Single source of truth for the product name and positioning.
// Change the name or domain here and every page, canonical and sitemap URL follows.
export const APP_NAME = "MockAloud";
export const APP_SHORT_NAME = "MockAloud";
export const APP_TAGLINE = "Practice real interviews out loud, with an AI that pushes back.";
export const APP_DESCRIPTION =
  "A voice-first AI mock interviewer for tech job-seekers, plus everyday conversation practice. " +
  "Speak your answers, get probing follow-ups, and receive feedback that quotes what you actually said.";
export const SITE_URL = "https://mockaloud.com";

// The site is reachable at other addresses too: the previous domain, Vercel's own
// URLs and any other alias. Only the canonical host (and its www form) may be
// indexed, so search engines do not see the same pages under several names.
const CANONICAL_HOST = new URL(SITE_URL).host;

export function isIndexableHost(host: string | undefined): boolean {
  const name = (host ?? "").toLowerCase().replace(/:\d+$/, "");
  return name === CANONICAL_HOST || name === `www.${CANONICAL_HOST}`;
}

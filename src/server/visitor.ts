// Facts about the caller that Cloudflare adds to every request. Cloudflare
// overwrites these headers, so a browser cannot fake them.
import { getRequestHeader } from "@tanstack/react-start/server";

export function visitorCountry(): string {
  // The dev server has no Cloudflare in front of it. DEV_COUNTRY picks a country to test.
  if (import.meta.env.DEV) return process.env.DEV_COUNTRY || "IN";
  return getRequestHeader("cf-ipcountry") ?? "";
}

export function visitorIp(): string {
  return getRequestHeader("cf-connecting-ip") ?? "unknown";
}

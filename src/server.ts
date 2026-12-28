import handler, { createServerEntry } from "@tanstack/react-start/server-entry";
import { SITE_URL } from "@/config/brand";

// Every request passes through here before the app sees it. The site must be
// reachable for search engines at one address only, so:
//   - www and the previous domain answer with a permanent redirect to the same
//     path on the canonical host. Google passes a moved page's standing along a
//     301, which a noindex tag does not do.
//   - the old domain's /blog/ pages were deleted on purpose, so they say 410
//     (gone for good) and are not sent anywhere.
//   - any other address (the test host, a preview URL) still serves the app but
//     tells crawlers not to index it, including files that have no <meta> tag.

const CANONICAL_HOST = new URL(SITE_URL).host;

/** Hosts whose visitors and links belong to the canonical host now. */
const MOVED_HOSTS = new Set([`www.${CANONICAL_HOST}`, "voxmind.space", "www.voxmind.space"]);

/** Hosts that used to carry the deleted /blog/ pages. */
const OLD_BLOG_HOSTS = new Set(["voxmind.space", "www.voxmind.space"]);

function requestHost(request: Request): string {
  // Vercel and other proxies put the visitor's host in this header.
  const forwarded = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  return (forwarded || new URL(request.url).host).toLowerCase().replace(/:\d+$/, "");
}

export function canonicalRedirect(request: Request): Response | undefined {
  const host = requestHost(request);
  if (!MOVED_HOSTS.has(host)) return undefined;
  const { pathname, search } = new URL(request.url);
  if (OLD_BLOG_HOSTS.has(host) && (pathname === "/blog" || pathname.startsWith("/blog/"))) {
    return new Response("Gone", {
      status: 410,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
    });
  }
  return new Response(null, {
    status: 301,
    headers: {
      Location: `${SITE_URL}${pathname}${search}`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

const isLocal = (host: string) =>
  host === "localhost" || host === "127.0.0.1" || host.endsWith(".localhost");

export default createServerEntry({
  async fetch(request, ...rest) {
    const redirect = canonicalRedirect(request);
    if (redirect) return redirect;

    const response = await handler.fetch(request, ...rest);
    const host = requestHost(request);
    if (host === CANONICAL_HOST || isLocal(host)) return response;

    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
});

import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, livePages, localePath, localesOf } from "@/content/pages";

// Built per request from the page registry, so a page joins the sitemap on its
// publish date without a deploy. Each language version of a page is its own URL.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = livePages()
          .flatMap((p) =>
            localesOf(p.id).map(
              (l) =>
                `  <url>\n    <loc>${absoluteUrl(localePath(l, p.path))}</loc>\n    <lastmod>${p.updatedDate ?? p.publishDate}</lastmod>\n  </url>`,
            ),
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

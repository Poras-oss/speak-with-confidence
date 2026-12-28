// Every public content page, the date it goes live, and the languages it exists in.
//
// Text lives in src/content/<locale>/<id>.ts. A page exists in a language when
// that file exists; nothing else has to be registered.
//
// A page whose publishDate is still in the future returns 404, is left out of
// /sitemap.xml and is left out of site navigation, in every language. On its date
// it appears in all three without a deploy.
import { notFound } from "@tanstack/react-router";
import { priceFor, type Price } from "@/config/pricing";
import { visitorPrice } from "@/utils/account";
import { APP_NAME, SITE_URL } from "@/config/brand";
import type { PageContent, UiStrings } from "./types";

export type PageType = "product" | "alternative" | "tool" | "guide";

export interface SitePage {
  /** Name of the content file, and the key for its navigation label. */
  id: string;
  /** English route path. Other languages put their prefix in front of it. */
  path: string;
  type: PageType;
  /** YYYY-MM-DD. The page is live from midnight on this date, India time. */
  publishDate: string;
  /** YYYY-MM-DD. Set only when the content itself changes. */
  updatedDate?: string;
}

/** Dates in this file are read in this time zone. */
const PUBLISH_UTC_OFFSET = "+05:30";

export const PAGES: SitePage[] = [
  { id: "home", path: "/", type: "product", publishDate: "2026-12-16" },
  {
    id: "ai-mock-interview-from-resume",
    path: "/ai-mock-interview-from-resume",
    type: "product",
    publishDate: "2026-12-22",
  },
  {
    id: "voice-mock-interview",
    path: "/voice-mock-interview",
    type: "product",
    publishDate: "2026-12-23",
  },
  {
    id: "google-interview-warmup",
    path: "/alternatives/google-interview-warmup",
    type: "alternative",
    publishDate: "2026-12-24",
  },
  {
    id: "filler-word-counter",
    path: "/tools/filler-word-counter",
    type: "tool",
    publishDate: "2026-12-25",
  },
  {
    id: "tell-me-about-yourself",
    path: "/guides/tell-me-about-yourself",
    type: "guide",
    publishDate: "2026-12-28",
  },
  {
    id: "hackerrank-mock-interview",
    path: "/alternatives/hackerrank-mock-interview",
    type: "alternative",
    publishDate: "2026-12-29",
  },
  {
    id: "hr-interview-questions",
    path: "/guides/hr-interview-questions",
    type: "guide",
    publishDate: "2026-12-30",
  },
  {
    id: "pramp",
    path: "/alternatives/pramp",
    type: "alternative",
    publishDate: "2026-12-31",
  },
  { id: "filler-words", path: "/guides/filler-words", type: "guide", publishDate: "2027-01-01" },
  {
    id: "how-to-stop-saying-um",
    path: "/guides/how-to-stop-saying-um",
    type: "guide",
    publishDate: "2027-01-04",
  },
  {
    id: "mock-interview-questions",
    path: "/guides/mock-interview-questions",
    type: "guide",
    publishDate: "2027-01-06",
  },
  {
    id: "what-is-a-mock-interview",
    path: "/guides/what-is-a-mock-interview",
    type: "guide",
    publishDate: "2027-01-08",
  },
  {
    id: "final-round-ai",
    path: "/alternatives/final-round-ai",
    type: "alternative",
    publishDate: "2027-01-11",
  },
  {
    id: "agentic-ai-interview-questions",
    path: "/questions/agentic-ai-interview-questions",
    type: "guide",
    publishDate: "2027-01-13",
  },
  {
    id: "gen-ai-interview-questions",
    path: "/questions/gen-ai-interview-questions",
    type: "guide",
    publishDate: "2027-01-15",
  },
  {
    id: "behavioral-interview-questions",
    path: "/guides/behavioral-interview-questions",
    type: "guide",
    publishDate: "2027-01-18",
  },
  { id: "star-method", path: "/guides/star-method", type: "guide", publishDate: "2027-01-20" },
  {
    id: "star-answer-checker",
    path: "/tools/star-answer-checker",
    type: "tool",
    publishDate: "2027-01-22",
  },
];

/* ---- Languages ------------------------------------------------------------ */

/** URL prefix of each language. English has none. */
export const LOCALES = ["en", "ja", "ko", "pt-br", "es", "de", "fr", "hi"] as const;
export type Locale = (typeof LOCALES)[number];

/** The value for <html lang> and hreflang. */
export const HREFLANG: Record<Locale, string> = {
  en: "en",
  ja: "ja",
  ko: "ko",
  "pt-br": "pt-BR",
  es: "es",
  de: "de",
  fr: "fr",
  hi: "hi",
};

export const isLocale = (value: string | undefined): value is Locale =>
  !!value && (LOCALES as readonly string[]).includes(value);

const contentFiles = import.meta.glob<{ default: PageContent }>(["./*/*.ts", "!./*/ui.ts"]);
const uiFiles = import.meta.glob<{ default: UiStrings }>("./*/ui.ts", { eager: true });

export function hasContent(locale: Locale, id: string): boolean {
  return `./${locale}/${id}.ts` in contentFiles;
}

/** Interface text for a language. Falls back to English until its ui.ts exists. */
export function getUi(locale: Locale): UiStrings {
  return (uiFiles[`./${locale}/ui.ts`] ?? uiFiles["./en/ui.ts"]).default;
}

/** Languages a page has been written in, English first. */
export function localesOf(id: string): Locale[] {
  return LOCALES.filter((l) => hasContent(l, id));
}

/** Site-relative URL of a page in a language. */
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export const absoluteUrl = (sitePath: string) => `${SITE_URL}${sitePath}`;

/* ---- Dates ---------------------------------------------------------------- */

export function getPage(path: string): SitePage | undefined {
  return PAGES.find((p) => p.path === path);
}

export function isLive(page: SitePage, now: Date = new Date()): boolean {
  return now.getTime() >= Date.parse(`${page.publishDate}T00:00:00${PUBLISH_UTC_OFFSET}`);
}

export function livePages(now: Date = new Date()): SitePage[] {
  return PAGES.filter((p) => isLive(p, now));
}

/** Pages to link to from navigation: live ones, plus scheduled ones in dev. */
export function linkablePages(now: Date = new Date()): SitePage[] {
  return import.meta.env.DEV ? PAGES : livePages(now);
}

/** "21 December 2026", in the page's language. */
export function formatDate(iso: string, locale: Locale = "en"): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(
    locale === "en" ? "en-GB" : HREFLANG[locale],
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  );
}

/* ---- Loading -------------------------------------------------------------- */

export interface PageData {
  locale: Locale;
  page: SitePage;
  content: PageContent;
  /** Premium, priced for the visitor's country. */
  price: Price;
}

/**
 * Route loader. A page that is not registered, not written in this language, or
 * not live yet is a 404. The dev server shows scheduled pages anyway, with a
 * banner, so they can be written and reviewed.
 */
export async function loadPage(locale: string | undefined, path: string): Promise<PageData> {
  const page = getPage(path);
  if (!page || !isLocale(locale) || !hasContent(locale, page.id)) throw notFound();
  if (!import.meta.env.DEV && !isLive(page)) throw notFound();
  const mod = await contentFiles[`./${locale}/${page.id}.ts`]();
  // A page is still worth showing when the price lookup fails.
  const price = await visitorPrice().catch(() => priceFor(null));
  // Content files write {brand}, {price} and {free}, so a new name or price is one edit
  // in brand.ts or pricing.ts.
  const content = JSON.parse(
    JSON.stringify(mod.default)
      .replaceAll("{brand}", APP_NAME)
      .replaceAll("{price}", () => price.label)
      .replaceAll("{free}", () => price.free),
  ) as PageContent;
  return { locale, page, content, price };
}

const FONT_LINKS = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Gabarito:wght@500;600&display=swap",
  },
];

/**
 * Head tags for a loaded page. The visible date, the schema dates and the sitemap
 * <lastmod> all come from the same registry entry.
 */
export function pageHead(data: PageData | undefined) {
  if (!data) return {};
  const { locale, page, content } = data;
  const url = absoluteUrl(localePath(locale, page.path));
  const homeUrl = absoluteUrl(localePath(locale, "/"));
  const ui = getUi(locale);
  const isHome = page.path === "/";

  const crumbs = [{ name: ui.home, url: homeUrl }];
  if (!isHome) crumbs.push({ name: ui.labels[page.id] ?? content.h1, url });

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    },
  ];
  if (isHome && locale === "en") {
    graph.push(
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: APP_NAME,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/favicon.svg"),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: APP_NAME,
        url: absoluteUrl("/"),
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    );
  }
  if (page.type === "guide" || page.type === "alternative") {
    graph.push({
      "@type": "Article",
      headline: content.title,
      description: content.description,
      inLanguage: HREFLANG[locale],
      datePublished: page.publishDate,
      dateModified: page.updatedDate ?? page.publishDate,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: APP_NAME, url: absoluteUrl("/") },
      publisher: { "@type": "Organization", name: APP_NAME, url: absoluteUrl("/") },
    });
  }

  // Each language version points at all the others, and at English as the default.
  const alternates = localesOf(page.id).map((l) => ({
    rel: "alternate",
    hrefLang: HREFLANG[l],
    href: absoluteUrl(localePath(l, page.path)),
  }));
  if (alternates.length > 1) {
    alternates.push({ rel: "alternate", hrefLang: "x-default", href: absoluteUrl(page.path) });
  }

  return {
    meta: [
      { title: `${content.title} | ${APP_NAME}` },
      { name: "description", content: content.description },
      { property: "og:title", content: content.title },
      { property: "og:description", content: content.description },
      { property: "og:url", content: url },
      { property: "og:type", content: page.type === "product" ? "website" : "article" },
      { property: "og:site_name", content: APP_NAME },
      { name: "twitter:title", content: content.title },
      { name: "twitter:description", content: content.description },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(alternates.length > 1 ? alternates : []),
      ...FONT_LINKS,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      },
    ],
  };
}

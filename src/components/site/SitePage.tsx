import { useEffect, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { APP_NAME } from "@/config/brand";
import {
  formatDate,
  getPage,
  getUi,
  hasContent,
  HREFLANG,
  isLive,
  linkablePages,
  localePath,
  localesOf,
  type Locale,
  type PageData,
} from "@/content/pages";
import type { Block, Inline, UiStrings } from "@/content/types";
import { FillerCounter } from "./FillerCounter";
import { StarChecker } from "./StarChecker";
import "../landing/landing.css";
import "./site.css";

/** Where the app looks to learn which language the visitor was reading in. */
export const LOCALE_STORAGE_KEY = "site:locale";

/** Links to the other content pages that are live in this language. */
export function SiteLinks({ locale = "en", exclude }: { locale?: Locale; exclude?: string }) {
  const ui = getUi(locale);
  const pages = linkablePages().filter(
    (p) => p.path !== "/" && p.id !== exclude && hasContent(locale, p.id),
  );
  return (
    <>
      {pages.map((p) => (
        <a key={p.id} href={localePath(locale, p.path)}>
          {ui.labels[p.id] ?? p.id}
        </a>
      ))}
    </>
  );
}

/** Turns [text](/path) and [^n] inside a string into links and citation marks. */
function inline(text: Inline, locale: Locale): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((\/[^)]*)\)|\[\^(\d+)\]/g;
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) {
      out.push(
        <sup key={m.index} className="sp-cite">
          <a href={`#source-${m[3]}`}>[{m[3]}]</a>
        </sup>,
      );
    } else {
      // Links are written with English paths. Use this language's version when it exists.
      const target = getPage(m[2]);
      const href = target && hasContent(locale, target.id) ? localePath(locale, m[2]) : m[2];
      out.push(
        <a key={m.index} href={href}>
          {m[1]}
        </a>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function BlockView({ block, locale, ui }: { block: Block; locale: Locale; ui: UiStrings }) {
  switch (block.t) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "p":
      return <p>{inline(block.text, locale)}</p>;
    case "ul":
    case "ol": {
      const List = block.t;
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>{inline(item, locale)}</li>
          ))}
        </List>
      );
    }
    case "answer":
      return (
        <p className="sp-answer">
          <b>{ui.sampleAnswer}</b>
          {block.text}
        </p>
      );
    case "talk":
      return (
        <figure className="sp-talk">
          {block.lines.map((line, i) => (
            <p key={i} data-who={line.who}>
              <b>{line.who === "i" ? ui.interviewer : ui.you}</b>
              {line.text}
            </p>
          ))}
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case "table":
      return (
        <div className="sp-table">
          <table>
            <thead>
              <tr>
                {block.head.map((cell, i) =>
                  cell ? (
                    <th key={i} scope="col">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} />
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row">
                        {inline(cell, locale)}
                      </th>
                    ) : (
                      <td key={c}>{inline(cell, locale)}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "faq":
      return (
        <div className="lp-faq sp-faq">
          {block.items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M10 2v16M2 10h16" />
                </svg>
              </summary>
              <p>{inline(item.a, locale)}</p>
            </details>
          ))}
        </div>
      );
    case "tool":
      return block.id === "star-checker" ? (
        <StarChecker s={ui.star} />
      ) : (
        <FillerCounter s={ui.counter} />
      );
  }
}

/** A content page in any language: nav, breadcrumb, heading, dates, body, sources. */
export function ContentPage({ data }: { data: PageData }) {
  const { locale, page, content } = data;
  const ui = getUi(locale);
  const scheduled = !isLive(page);
  const isHome = page.path === "/";
  const others = localesOf(page.id).filter((l) => l !== locale);
  const appHref = "/app";

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Storage can be unavailable in private windows. The notice then relies on the browser language.
    }
  }, [locale]);

  return (
    <div className="lp sp antialiased">
      <header className="lp-nav">
        <div className="lp-nav__row">
          <a
            href={localePath(locale, "/")}
            className="lp-display text-xl tracking-tight whitespace-nowrap"
          >
            {APP_NAME}
          </a>
          <Link to={appHref} className="lp-btn lp-btn--sm">
            {ui.startShort}
          </Link>
        </div>
      </header>

      {scheduled && (
        <p className="sp-scheduled" role="status">
          Scheduled. This page returns 404 in production until {formatDate(page.publishDate)}.
        </p>
      )}

      <main>
        <div className="sp-head">
          <div className="sp-wrap">
            {!isHome && (
              <nav className="sp-crumbs" aria-label="Breadcrumb">
                <a href={localePath(locale, "/")}>{ui.home}</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{ui.labels[page.id] ?? content.h1}</span>
              </nav>
            )}
            <h1>{content.h1}</h1>
            <p className="lp-lead sp-lead">{content.lead}</p>
            {ui.practiceNotice && <p className="sp-notice">{ui.practiceNotice}</p>}
            {isHome ? (
              <Link to={appHref} className="lp-btn lp-btn--lg mt-7">
                {ui.startLong}
              </Link>
            ) : (
              <p className="sp-dates">
                {ui.published}{" "}
                <time dateTime={page.publishDate}>{formatDate(page.publishDate, locale)}</time>
                {page.updatedDate && page.updatedDate !== page.publishDate && (
                  <>
                    , {ui.updated}{" "}
                    <time dateTime={page.updatedDate}>
                      {formatDate(page.updatedDate, locale)}
                    </time>
                  </>
                )}
              </p>
            )}
          </div>
        </div>

        <div className="sp-wrap sp-prose">
          {content.blocks.map((block, i) => (
            <BlockView key={i} block={block} locale={locale} ui={ui} />
          ))}
          {content.sources && content.sources.length > 0 && (
            <>
              <h2>{ui.sourcesHeading}</h2>
              <ol className="sp-sources">
                {content.sources.map((s, i) => (
                  <li key={s.url} id={`source-${i + 1}`}>
                    {s.by}.{" "}
                    <a href={s.url} rel="noopener noreferrer" target="_blank">
                      {s.title}
                    </a>
                    .{s.note ? ` ${s.note}` : ""}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>

        <section className="lp-sheet lp-sheet--sky sp-close">
          <div className="sp-wrap">
            <h2 className="lp-h3">{ui.closeTitle}</h2>
            <p className="lp-lead mt-4 mx-auto max-w-[34rem]">
              {content.closing ?? ui.closeDefault}
            </p>
            <Link to={appHref} className="lp-btn lp-btn--lg mt-7">
              {ui.startLong}
            </Link>
          </div>
        </section>
      </main>

      <footer className="lp-foot">
        <div className="lp-wrap grid gap-6 text-[0.95rem]">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <a href={localePath(locale, "/")} className="lp-display text-lg">
              {APP_NAME}
            </a>
            <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
              <SiteLinks locale={locale} exclude={page.id} />
            </nav>
          </div>
          {others.length > 0 && (
            <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label={ui.otherLanguages}>
              <span className="opacity-70">{ui.otherLanguages}:</span>
              {others.map((l) => (
                <a key={l} href={localePath(l, page.path)} hrefLang={HREFLANG[l]} lang={HREFLANG[l]}>
                  {getUi(l).languageName}
                </a>
              ))}
            </nav>
          )}
        </div>
      </footer>
    </div>
  );
}

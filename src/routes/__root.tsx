import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useParams,
} from "@tanstack/react-router";
import { ClerkProvider } from "@clerk/clerk-react";

import appCss from "../styles.css?url";
import { APP_NAME, APP_DESCRIPTION, SITE_URL, isIndexableHost } from "@/config/brand";
import { requestHost } from "@/server/host.functions";
import { startAnalytics } from "@/utils/analytics";
import { useEffect } from "react";
import { HREFLANG, isLocale } from "@/content/pages";

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  // Which address the page was asked for. Known from the request on the server
  // and from the address bar in the browser, so it costs no extra request.
  loader: async () => ({
    indexable: isIndexableHost(
      typeof window === "undefined" ? await requestHost() : window.location.host,
    ),
  }),
  staleTime: Infinity,
  head: ({ loaderData }) => ({
    meta: [
      // Every address other than the canonical one asks not to be indexed.
      ...(loaderData && !loaderData.indexable
        ? [{ name: "robots", content: "noindex, nofollow" }]
        : []),
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${APP_NAME}: voice-first AI mock interviews` },
      {
        name: "description",
        content: APP_DESCRIPTION,
      },
      { name: "keywords", content: "ai mock interview, mock interview practice, voice interview practice, technical interview prep, behavioral interview practice, resume based interview questions, conversation practice, spoken english practice" },
      { name: "author", content: APP_NAME },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
    ],
    links: [
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  // Cobalt and pink by default. Add data-palette="citrus" to <html> for the green
  // and orange pair; both are defined in src/styles.css.
  // Translated pages live under /<locale>/. Everything else is English.
  const { locale } = useParams({ strict: false }) as { locale?: string };
  return (
    <html lang={isLocale(locale) ? HREFLANG[locale] : "en"}>
      <head>
        <HeadContent />
        {/* Google Tag Manager. The first script queues the start event the container waits for. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-K7GSVQV7" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: APP_NAME,
              operatingSystem: "Web",
              applicationCategory: "EducationalApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              description: APP_DESCRIPTION,
            }),
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  useEffect(() => {
    void startAnalytics();
  }, []);
  // If no Clerk key is configured, render the app without auth (graceful fallback).
  if (!CLERK_PUBLISHABLE_KEY || CLERK_PUBLISHABLE_KEY.includes("REPLACE_ME")) {
    if (typeof window !== "undefined") {
      console.warn("[Clerk] VITE_CLERK_PUBLISHABLE_KEY is not set. Auth UI is disabled.");
    }
    return <Outlet />;
  }
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY} afterSignOutUrl="/">
      <Outlet />
    </ClerkProvider>
  );
}

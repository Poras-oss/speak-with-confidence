import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { OutclassBanner } from "@/components/OutclassBanner";
import { ScrollStory } from "@/components/landing/ScrollStory";
import { HeroMarkup } from "@/components/landing/HeroMarkup";
import { Conversation, Faq, Features, FinalCta, Pricing } from "@/components/landing/sections";
import { APP_NAME, APP_DESCRIPTION } from "@/config/brand";

const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined;
const clerkEnabled = !!CLERK_KEY && !CLERK_KEY.includes("REPLACE_ME");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${APP_NAME}: spoken mock interviews for tech job-seekers` },
      {
        name: "description",
        content:
          "Practice tech interviews out loud with an AI interviewer. Questions come from your resume and the job description, the AI asks follow-up questions, and feedback quotes your own answers.",
      },
      {
        property: "og:title",
        content: `${APP_NAME}: spoken mock interviews with an AI interviewer`,
      },
      { property: "og:description", content: APP_DESCRIPTION },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  component: Landing,
});

/* Primary CTA: opens the sign-in modal for guests, goes to /app when signed in. */
function StartCTA({
  children,
  className = "",
  size = "md",
}: {
  children: React.ReactNode;
  className?: string;
  size?: "md" | "lg";
}) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-semibold transition-opacity duration-200";
  const sizes = size === "lg" ? "px-8 py-4 text-base" : "px-5 py-2.5 text-sm";
  const cls = `${base} ${sizes} bg-primary text-primary-foreground hover:opacity-90 ${className}`;

  if (!clerkEnabled) {
    return (
      <Link to="/app" className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <>
      <SignedIn>
        <Link to="/app" className={cls}>
          {children}
        </Link>
      </SignedIn>
      <SignedOut>
        <SignInButton mode="modal" forceRedirectUrl="/app">
          <button className={cls}>{children}</button>
        </SignInButton>
      </SignedOut>
    </>
  );
}

function Landing() {
  const primary = <StartCTA size="lg">Start a mock interview</StartCTA>;
  return (
    <div className="min-h-screen bg-canvas text-warm font-display antialiased">
      <Nav />
      <main>
        <HeroMarkup
          cta={
            <StartCTA size="lg" className="hero-cta">
              Start a mock interview
            </StartCTA>
          }
        />
        <ScrollStory />
        <Features />
        <Conversation cta={<StartCTA size="lg">Start a conversation</StartCTA>} />
        <Pricing cta={primary} />
        <Faq />
      </main>
      <FinalCta
        cta={
          <StartCTA size="lg" className="final-cta">
            Start a mock interview
          </StartCTA>
        }
      />
      <OutclassBanner />
      <Footer />
    </div>
  );
}

const NAV_LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-canvas/90 backdrop-blur border-b transition-colors duration-300 ${
        scrolled ? "border-border" : "border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="font-semibold tracking-tight text-lg text-warm">
          {APP_NAME}
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-warm-muted">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-warm transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {clerkEnabled && (
            <SignedIn>
              <UserButton appearance={{ elements: { avatarBox: "h-8 w-8" } }} />
            </SignedIn>
          )}
          <StartCTA>Start free</StartCTA>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-4 text-sm text-warm-muted">
        <span className="text-warm font-medium">{APP_NAME}</span>
        <div className="flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-warm transition-colors">
              {l.label}
            </a>
          ))}
          <Link to="/blog" className="hover:text-warm transition-colors">
            Blog
          </Link>
        </div>
      </div>
    </footer>
  );
}

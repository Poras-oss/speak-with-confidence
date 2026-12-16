import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/LandingPage";
import { APP_NAME } from "@/config/brand";

const TITLE = `${APP_NAME}: practice interviews and speaking out loud`;
const DESCRIPTION =
  "Get over interview anxiety by practicing out loud. An AI interviewer asks questions from your resume and the job post, follows up on your answers, and shows you what to say better.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Gabarito:wght@500;600&display=swap",
      },
    ],
  }),
  component: LandingPage,
});

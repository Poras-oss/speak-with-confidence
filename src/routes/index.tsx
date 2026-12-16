import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/LandingPage";
import { loadPage, pageHead } from "@/content/pages";

// The English home page is the landing component. Its title, description and
// language alternates come from src/content/en/home.ts like every other page.
export const Route = createFileRoute("/")({
  loader: () => loadPage("en", "/"),
  head: ({ loaderData }) => pageHead(loaderData),
  component: LandingPage,
});

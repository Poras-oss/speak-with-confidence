import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/SitePage";
import { loadPage, pageHead } from "@/content/pages";

export const Route = createFileRoute("/guides/tell-me-about-yourself")({
  loader: () => loadPage("en", "/guides/tell-me-about-yourself"),
  head: ({ loaderData }) => pageHead(loaderData),
  component: () => <ContentPage data={Route.useLoaderData()} />,
});

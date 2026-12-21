import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/SitePage";
import { loadPage, pageHead } from "@/content/pages";

export const Route = createFileRoute("/alternatives/final-round-ai")({
  loader: () => loadPage("en", "/alternatives/final-round-ai"),
  head: ({ loaderData }) => pageHead(loaderData),
  component: () => <ContentPage data={Route.useLoaderData()} />,
});

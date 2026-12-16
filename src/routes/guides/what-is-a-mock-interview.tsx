import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/SitePage";
import { loadPage, pageHead } from "@/content/pages";

export const Route = createFileRoute("/guides/what-is-a-mock-interview")({
  loader: () => loadPage("en", "/guides/what-is-a-mock-interview"),
  head: ({ loaderData }) => pageHead(loaderData),
  component: () => <ContentPage data={Route.useLoaderData()} />,
});

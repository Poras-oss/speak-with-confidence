import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/SitePage";
import { loadPage, pageHead } from "@/content/pages";

export const Route = createFileRoute("/guides/hr-interview-questions")({
  loader: () => loadPage("en", "/guides/hr-interview-questions"),
  head: ({ loaderData }) => pageHead(loaderData),
  component: () => <ContentPage data={Route.useLoaderData()} />,
});

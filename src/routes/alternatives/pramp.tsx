import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/SitePage";
import { loadPage, pageHead } from "@/content/pages";

export const Route = createFileRoute("/alternatives/pramp")({
  loader: () => loadPage("en", "/alternatives/pramp"),
  head: ({ loaderData }) => pageHead(loaderData),
  component: () => <ContentPage data={Route.useLoaderData()} />,
});

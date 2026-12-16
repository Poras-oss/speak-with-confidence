import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/SitePage";
import { loadPage, pageHead } from "@/content/pages";

// Home page of a translated language, e.g. /ja. English lives at "/".
export const Route = createFileRoute("/$locale/")({
  loader: ({ params }) => {
    if (params.locale === "en") throw notFound();
    return loadPage(params.locale, "/");
  },
  head: ({ loaderData }) => pageHead(loaderData),
  component: () => <ContentPage data={Route.useLoaderData()} />,
});

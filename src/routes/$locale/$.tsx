import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/SitePage";
import { loadPage, pageHead } from "@/content/pages";

// Every translated content page, e.g. /ja/guides/filler-words. The path after the
// language prefix is the page's English path.
export const Route = createFileRoute("/$locale/$")({
  loader: ({ params }) => {
    if (params.locale === "en") throw notFound();
    return loadPage(params.locale, `/${params._splat ?? ""}`);
  },
  head: ({ loaderData }) => pageHead(loaderData),
  component: () => <ContentPage data={Route.useLoaderData()} />,
});

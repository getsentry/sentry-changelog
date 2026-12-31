import type { Metadata } from "next";
import { createLoader, type SearchParams } from "nuqs/server";
import { Fragment, Suspense } from "react";
import {
  defaultFeedQuery,
  type FeedQuery,
  feedParsers,
  getFeedPage,
  serializeFeedQuery,
} from "@/lib/changelog-feed";
import { getChangelogSummaries } from "@/server/utils";
import { ChangelogFeed } from "./feed";
import Header from "./header";

const loadFeedQuery = createLoader(feedParsers);

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  // The entries are files, so they are available during prerendering. The list
  // has its own Suspense boundary for URL filters, with real articles as fallback.
  return (
    <Fragment>
      <Header />
      <Suspense fallback={await ChangelogFeed({ query: defaultFeedQuery })}>
        <QueryFeed searchParams={searchParams} />
      </Suspense>
    </Fragment>
  );
}

async function QueryFeed({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return <ChangelogFeed query={await loadFeedQuery(searchParams)} />;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const query = await loadFeedQuery(searchParams);
  const page = await getCanonicalPage(query);
  const title = "Sentry Changelog: Product Updates and SDK Releases";
  return {
    title: { absolute: page > 1 ? `${title} (Page ${page})` : title },
    description:
      "Stay up to date on everything big and small, from product updates to SDK changes with the Sentry Changelog.",
    alternates: {
      canonical: `https://sentry.io/changelog/${serializeFeedQuery({ page })}`,
    },
  };
}

// Each page of the full list is its own page to search engines, because the
// later pages are how they reach older entries. A search or a filter shows the
// same entries again, so it counts as the index.
async function getCanonicalPage(query: FeedQuery) {
  "use cache";
  if (query.search || query.month || query.categories.length > 0) return 1;
  return getFeedPage(await getChangelogSummaries(), query).page;
}

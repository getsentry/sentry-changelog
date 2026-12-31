import RSS from "rss";
import { getChangelogs } from "@/server/utils";

export async function GET() {
  const feed = new RSS({
    title: "Sentry Changelog",
    description:
      "Stay up to date on everything big and small, from product updates to SDK changes with the Sentry Changelog.",
    feed_url: "https://sentry.io/changelog/feed.xml",
    site_url: "https://sentry.io/changelog/",
    copyright: `Copyright ${new Date().getFullYear().toString()}, Sentry`,
    language: "en-US",
    pubDate: new Date().toUTCString(),
    ttl: 60,
  });

  const allChangelogs = await getChangelogs();

  if (allChangelogs) {
    allChangelogs.map((changelog) => {
      return feed.item({
        title: changelog.title,
        description:
          changelog.summary ??
          (changelog.content && `${changelog.content?.slice(0, 100)}...`) ??
          "",
        url: `https://sentry.io/changelog/${changelog.slug}/`,
        // Feed readers show an entry again when its guid changes, so this
        // keeps the URL without the slash that it had from the start.
        guid: `https://sentry.io/changelog/${changelog.slug}`,
        categories:
          changelog.categories.map((category) => {
            return category.name;
          }) || [],
        date: changelog.publishedAt,
      });
    });
  }

  return new Response(feed.xml({ indent: true }), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}

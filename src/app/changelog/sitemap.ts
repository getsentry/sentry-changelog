import type { MetadataRoute } from "next";
import { getChangelogs } from "@/server/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await getChangelogs();
  return [
    {
      url: "https://sentry.io/changelog/",
      lastModified: entries[0]?.publishedAt,
    },
    ...entries.map(({ slug, publishedAt, updatedAt }) => ({
      url: `https://sentry.io/changelog/${slug}/`,
      lastModified: updatedAt ?? publishedAt,
    })),
  ];
}

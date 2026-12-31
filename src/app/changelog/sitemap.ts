import type { MetadataRoute } from "next";
import { type Changelog, getChangelogs } from "@/server/utils";

const lastChange = ({ publishedAt, updatedAt }: Changelog) =>
  updatedAt ?? publishedAt;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await getChangelogs();
  // The index shows the titles and summaries of the ten newest entries.
  const onIndex = entries.slice(0, 10).map((entry) => +lastChange(entry));
  return [
    {
      url: "https://sentry.io/changelog/",
      lastModified: new Date(Math.max(...onIndex)),
    },
    ...entries.map((entry) => ({
      url: `https://sentry.io/changelog/${entry.slug}/`,
      lastModified: lastChange(entry),
    })),
  ];
}

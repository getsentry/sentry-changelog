import type { MetadataRoute } from "next";
import { getChangelogs } from "@/server/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    { url: "https://sentry.io/changelog/" },
    ...(await getChangelogs()).map(({ slug, publishedAt }) => ({
      url: `https://sentry.io/changelog/${slug}/`,
      lastModified: publishedAt,
    })),
  ];
}

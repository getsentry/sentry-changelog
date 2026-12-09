"use cache";

import type { ChangelogSummary } from "@/lib/changelog-feed";
import {
  entryId,
  loadChangelogFiles,
  loadLegacyIds,
  resolveDate,
  validateEntries,
} from "../../scripts/changelog/lib.mjs";

export type Category = { id: string; name: string; deleted: boolean };

export type Changelog = {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  image: string | null;
  content: string;
  publishedAt: Date;
  platform: string[];
  broadcastCategory: string | null;
  categories: Category[];
};

type ChangelogFile = {
  slug: string;
  frontmatter: {
    title: string;
    published?: boolean;
    summary?: string;
    image?: string;
    categories?: string[];
    platform?: string[];
    broadcastCategory?: string;
  };
  content: string;
};

/**
 * Every published entry in content/changelog, newest first. The files are the
 * only source: a merge to main deploys them. An entry with "published: false"
 * is a draft and is not shown anywhere.
 */
export async function getChangelogs(): Promise<Changelog[]> {
  const files = await loadChangelogFiles();
  const legacyIds = await loadLegacyIds();
  const errors = validateEntries(files, legacyIds);
  if (errors.length > 0) {
    throw new Error(`Invalid changelog files:\n${errors.join("\n")}`);
  }

  return (files as ChangelogFile[])
    .filter(({ frontmatter }) => frontmatter.published !== false)
    .map(({ slug, frontmatter, content }) => ({
      id: entryId(slug, legacyIds),
      title: frontmatter.title,
      slug,
      summary: frontmatter.summary ?? null,
      image: frontmatter.image ?? null,
      content,
      publishedAt: resolveDate(frontmatter) as Date,
      platform: frontmatter.platform ?? [],
      broadcastCategory: frontmatter.broadcastCategory ?? null,
      categories: [...new Set(frontmatter.categories ?? [])].map((name) => ({
        id: legacyIds.categories[name] ?? name,
        name,
        deleted: false,
      })),
    }))
    .sort(
      (a, b) =>
        b.publishedAt.getTime() - a.publishedAt.getTime() ||
        (a.id < b.id ? 1 : -1),
    );
}

export async function getChangelogSummaries(): Promise<ChangelogSummary[]> {
  return (await getChangelogs()).map((row) => {
    const month = row.publishedAt.toLocaleString("en-EN", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    const summary = row.summary ?? "";
    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
      summary,
      publishedAt: row.publishedAt.toISOString(),
      categories: row.categories,
      month,
      searchText: [
        row.title,
        summary,
        ...row.categories.map(({ name }) => name),
        month,
      ]
        .join(" ")
        .toLowerCase(),
    };
  });
}

export async function getChangelog(slug: string): Promise<Changelog | null> {
  return (await getChangelogs()).find((entry) => entry.slug === slug) ?? null;
}

export async function getRecentChangelogs() {
  return (await getChangelogs())
    .slice(0, 4)
    .map(({ slug, title, image, publishedAt }) => ({
      slug,
      title,
      image,
      publishedAt,
    }));
}

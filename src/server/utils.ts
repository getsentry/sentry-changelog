"use cache";

import type { ChangelogSummary } from "@/lib/changelog-feed";
import {
  entryId,
  loadCategoryIds,
  loadChangelogFiles,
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
  published: boolean;
  publishedAt: Date | null;
  platform: string[];
  broadcastCategory: string | null;
  categories: Category[];
};

type ChangelogFile = {
  slug: string;
  frontmatter: {
    id?: string;
    title: string;
    summary?: string;
    image?: string;
    published?: boolean;
    deleted?: boolean;
    categories?: string[];
    platform?: string[];
    broadcastCategory?: string;
  };
  content: string;
};

/**
 * Every entry in content/changelog that is not deleted, newest first. The
 * files are the only source: a merge to main deploys them.
 */
async function loadEntries(): Promise<Changelog[]> {
  const files = await loadChangelogFiles();
  const errors = validateEntries(files);
  if (errors.length > 0) {
    throw new Error(`Invalid changelog files:\n${errors.join("\n")}`);
  }
  const categoryIds: Record<string, string> = await loadCategoryIds();

  return (files as ChangelogFile[])
    .filter(({ frontmatter }) => frontmatter.deleted !== true)
    .map(({ slug, frontmatter, content }) => ({
      id: entryId(slug, frontmatter),
      title: frontmatter.title,
      slug,
      summary: frontmatter.summary ?? null,
      image: frontmatter.image ?? null,
      content,
      published: frontmatter.published === true,
      publishedAt: resolveDate(frontmatter),
      platform: frontmatter.platform ?? [],
      broadcastCategory: frontmatter.broadcastCategory ?? null,
      categories: [...new Set(frontmatter.categories ?? [])].map((name) => ({
        id: categoryIds[name] ?? name,
        name,
        deleted: false,
      })),
    }))
    .sort(
      (a, b) =>
        (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0) ||
        (a.id < b.id ? 1 : -1),
    );
}

export async function getChangelogs(): Promise<Changelog[]> {
  return (await loadEntries()).filter(({ published }) => published);
}

export async function getChangelogSummaries(): Promise<ChangelogSummary[]> {
  return (await getChangelogs()).flatMap((row) => {
    if (!row.publishedAt) return [];
    const month = row.publishedAt.toLocaleString("en-EN", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    const summary = row.summary ?? "";
    return [
      {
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
      },
    ];
  });
}

/** The entry for a slug, published or not. Callers hide drafts. */
export async function getChangelog(slug: string): Promise<Changelog | null> {
  return (await loadEntries()).find((entry) => entry.slug === slug) ?? null;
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

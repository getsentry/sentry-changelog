"use cache";

import type { ChangelogSummary } from "@/lib/changelog-feed";
import {
  entryId,
  loadChangelogFiles,
  loadLegacyIds,
  parseDate,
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
  updatedAt: Date | null;
  platform: string[];
  broadcastCategory: string | null;
  inProductWhatsNew: boolean;
  categories: Category[];
};

type ChangelogFile = {
  slug: string;
  frontmatter: {
    title: string;
    summary?: string;
    image?: string;
    updated?: string | Date;
    categories?: string[];
    platform?: string[];
    broadcastCategory?: string;
    inProductWhatsNew?: boolean;
  };
  content: string;
};

/**
 * Every entry in content/changelog, newest first. The files are the only
 * source: a merge to main deploys them.
 */
export async function getChangelogs(): Promise<Changelog[]> {
  const files = await loadChangelogFiles();
  const legacyIds = await loadLegacyIds();
  const errors = validateEntries(files, legacyIds);
  if (errors.length > 0) {
    throw new Error(`Invalid changelog files:\n${errors.join("\n")}`);
  }

  return (files as ChangelogFile[])
    .map(({ slug, frontmatter, content }) => ({
      id: entryId(slug, legacyIds),
      title: frontmatter.title,
      slug,
      summary: frontmatter.summary ?? null,
      image: frontmatter.image ?? null,
      content,
      publishedAt: resolveDate(frontmatter) as Date,
      updatedAt: parseDate(frontmatter.updated),
      platform: frontmatter.platform ?? [],
      broadcastCategory: frontmatter.broadcastCategory ?? null,
      inProductWhatsNew: frontmatter.inProductWhatsNew ?? true,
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

/**
 * The entries an entry's page links to: its neighbors by date, so every entry
 * is linked from somewhere, and up to three more that share a category, or the
 * newest ones if none do.
 */
export async function getEntryLinks(slug: string) {
  const entries = await getChangelogs();
  const index = entries.findIndex((entry) => entry.slug === slug);
  const current = entries[index];
  if (!current) return null;
  const newer = entries[index - 1];
  const older = entries[index + 1];
  const others = entries.filter(
    (entry) => entry !== current && entry !== newer && entry !== older,
  );

  // Categories differ in case between entries, e.g. "Performance".
  const names = new Set(
    current.categories.map(({ name }) => name.toLowerCase()),
  );
  const timeApart = (entry: Changelog) =>
    Math.abs(entry.publishedAt.getTime() - current.publishedAt.getTime());
  const related = others
    .map((entry) => ({
      entry,
      shared: entry.categories.filter(({ name }) =>
        names.has(name.toLowerCase()),
      ).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort(
      (a, b) => b.shared - a.shared || timeApart(a.entry) - timeApart(b.entry),
    )
    .map(({ entry }) => entry);

  const toLink = ({ slug, title, publishedAt }: Changelog) => ({
    slug,
    title,
    publishedAt,
  });
  return {
    newer: newer ? toLink(newer) : null,
    older: older ? toLink(older) : null,
    hasRelated: related.length > 0,
    list: (related.length > 0 ? related : others).slice(0, 3).map(toLink),
  };
}

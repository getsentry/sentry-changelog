#!/usr/bin/env node
/**
 * One-off: write a Markdown file for every database entry that the files do
 * not own yet, so the files become the only source of truth.
 *
 * - Rows without a file get a new file (deleted rows are skipped).
 * - Rows edited in the old admin UI (adminManaged) get their file rewritten
 *   from the database, because the database has the live version.
 *
 * Reads only, in a read-only transaction. Run it, then check the result with
 * `pnpm changelog:sync --dry-run`, which must report no changes.
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { dump } from "js-yaml";
import { Pool } from "pg";
import {
  _CategoryToChangelog,
  Category,
  Changelog,
  User,
} from "../../src/server/db/schema";
import { CONTENT_DIR, loadChangelogFiles } from "./lib.mjs";

const pool = new Pool({ connectionString: process.env.NEON_DATABASE_URL });
const db = drizzle(pool);

// Midnight UTC dates keep the short YYYY-MM-DD form that people write by
// hand. Other times keep the full timestamp, so the order does not change.
function formatDate(date: Date): string {
  const iso = date.toISOString();
  return iso.endsWith("T00:00:00.000Z") ? iso.slice(0, 10) : iso;
}

async function main() {
  const { rows, categoryRows } = await db.transaction(
    async (tx) => ({
      rows: await tx
        .select({ changelog: Changelog, author: User.email })
        .from(Changelog)
        .leftJoin(User, eq(Changelog.authorId, User.id)),
      categoryRows: await tx
        .select({ changelogId: _CategoryToChangelog.B, name: Category.name })
        .from(_CategoryToChangelog)
        .innerJoin(Category, eq(_CategoryToChangelog.A, Category.id)),
    }),
    { accessMode: "read only" },
  );
  const categories = new Map<string, string[]>();
  for (const { changelogId, name } of categoryRows) {
    categories.set(changelogId, [...(categories.get(changelogId) ?? []), name]);
  }

  const files = new Map(
    (await loadChangelogFiles()).map(({ slug, filename }) => [slug, filename]),
  );
  const usedFilenames = new Set(files.values());

  let created = 0;
  let rewritten = 0;
  const emptyBodies: string[] = [];

  for (const { changelog: row, author } of rows) {
    const existingFile = files.get(row.slug);
    if (existingFile ? !row.adminManaged : row.deleted) continue;

    let filename = existingFile;
    if (!filename) {
      const month = (row.publishedAt ?? row.createdAt)
        .toISOString()
        .slice(0, 7);
      filename = `${month}-${row.slug}.md`;
      if (usedFilenames.has(filename)) {
        throw new Error(`File name ${filename} is already used`);
      }
      usedFilenames.add(filename);
    }

    // Keys left out here are the same as the sync's defaults (null or empty).
    const frontmatter: Record<string, unknown> = {
      title: row.title,
      slug: row.slug,
    };
    if (row.summary !== null) frontmatter.summary = row.summary;
    if (row.image !== null) frontmatter.image = row.image;
    const names = [...(categories.get(row.id) ?? [])].sort();
    if (names.length > 0) frontmatter.categories = names;
    if (row.platform.length > 0) frontmatter.platform = row.platform;
    if (row.broadcastCategory !== null) {
      frontmatter.broadcastCategory = row.broadcastCategory;
    }
    frontmatter.published = row.published;
    if (row.deleted) frontmatter.deleted = true;
    if (row.publishedAt) frontmatter.date = formatDate(row.publishedAt);
    if (author) frontmatter.author = author;

    const body = (row.content ?? "").trim();
    if (body === "" && !row.deleted) emptyBodies.push(filename);

    await writeFile(
      path.join(CONTENT_DIR, filename),
      `---\n${dump(frontmatter, { lineWidth: -1 })}---\n\n${body}\n`,
    );
    if (existingFile) rewritten++;
    else created++;
  }

  console.log(
    `Created ${created} file(s), rewrote ${rewritten} admin-edited file(s).`,
  );
  if (emptyBodies.length > 0) {
    console.warn(`Entries with an empty body: ${emptyBodies.join(", ")}`);
  }
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());

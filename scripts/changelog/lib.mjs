import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { load } from "js-yaml";

export const CONTENT_DIR = path.join(process.cwd(), "content", "changelog");

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// Live entries created in the old admin UI before the kebab-case rule. Their
// slugs are public URLs, so they keep them. Do not add new slugs here.
const LEGACY_SLUGS = new Set([
  "-surface-sentry-context-while-debugging-your-own-site-with-the-dev-toolbar",
  "ai-agent-monitoring--open-beta",
  "build-dashboard-widgets-for-your-metrics---open-beta",
  "compare-queries-in-trace-explorer--early-adopters",
  "debug-hydration-errors-with-our-diff-tool---now-generally-available",
  "debug-issues-better-with-feature-flag-context---now-in-beta",
  "gh-copilot-agent-GA",
  "issue-priority---early-adopters-release",
  "logs-in-sentry---open-beta",
  "mcp-monitoring---generally-available",
  "monitors--alerts--now-generally-available",
  "monitors--alerts-are-in-early-access",
  "one-alert-to-rule-them-all-and-every-project-you-add-later-",
  "query-your-traces-using-natural-language---available-for-early-adopters",
  "redesigned-conversations-view-",
  "replay-ai-summaries--now-available-for-early-adopters",
  "serilog-integration-for-net-",
  "session-replay--quality-of-life-updates",
  "Span-Metrics",
  "turso--sentry-trace-slow-queries-and-capture-sqlite-errors",
]);
const FRONTMATTER_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

/**
 * Split a raw markdown file into its YAML frontmatter and body.
 * Returns { frontmatter, body } where frontmatter is a parsed object.
 */
export function parseFrontmatter(raw) {
  const match = raw.match(FRONTMATTER_RE);
  if (!match) {
    return { frontmatter: null, body: raw.trim() };
  }
  const frontmatter = load(match[1]) ?? {};
  if (typeof frontmatter !== "object" || Array.isArray(frontmatter)) {
    throw new Error("Frontmatter must be a YAML mapping");
  }
  return { frontmatter, body: (match[2] ?? "").trim() };
}

/** Files starting with "_" or "." (and README) are templates/docs and ignored. */
function isContentFile(name) {
  return (
    (name.endsWith(".md") || name.endsWith(".mdx")) &&
    !name.startsWith("_") &&
    !name.startsWith(".") &&
    name.toLowerCase() !== "readme.md"
  );
}

/**
 * Load and parse every changelog file in CONTENT_DIR.
 * Returns an array of { filename, slug, frontmatter, content }.
 * Does NOT validate — call validateEntries for that.
 */
export async function loadChangelogFiles(dir = CONTENT_DIR) {
  let names;
  try {
    names = await readdir(dir);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const files = names.filter(isContentFile).sort();
  const entries = [];

  for (const filename of files) {
    const raw = await readFile(path.join(dir, filename), "utf8");
    const { frontmatter, body } = parseFrontmatter(raw);
    const fallbackSlug = filename.replace(/\.(md|mdx)$/, "");
    entries.push({
      filename,
      slug: frontmatter?.slug ?? fallbackSlug,
      frontmatter: frontmatter ?? {},
      content: body,
    });
  }

  return entries;
}

/**
 * Ids from the old database: { changelogs: slug -> id, categories: name -> id }.
 * getsentry matches "What's New" broadcasts by the entry id, so these must not
 * change.
 */
export async function loadLegacyIds(dir = CONTENT_DIR) {
  return JSON.parse(await readFile(path.join(dir, "legacy-ids.json"), "utf8"));
}

/** The entry's public id: its old database id, or a hash of its slug. */
export function entryId(slug, legacyIds) {
  return (
    legacyIds.changelogs[slug] ??
    createHash("sha256").update(slug).digest("hex").slice(0, 24)
  );
}

/**
 * Validate parsed entries. Returns an array of error strings (empty == valid).
 */
export function validateEntries(entries, legacyIds) {
  const errors = [];
  const seenSlugs = new Map();
  const seenIds = new Map();

  for (const entry of entries) {
    const { filename, slug, frontmatter, content } = entry;
    const prefix = `${filename}:`;

    if (!frontmatter || Object.keys(frontmatter).length === 0) {
      errors.push(`${prefix} missing YAML frontmatter block`);
      continue;
    }

    if (
      typeof frontmatter.title !== "string" ||
      frontmatter.title.trim() === ""
    ) {
      errors.push(
        `${prefix} "title" is required and must be a non-empty string`,
      );
    }

    // Guard the type first: YAML can parse `slug: 123` as a number, which
    // RegExp.test would silently coerce, and which dedup would mis-key.
    if (typeof slug !== "string") {
      errors.push(`${prefix} "slug" must be a string`);
    } else {
      if (!SLUG_RE.test(slug) && !LEGACY_SLUGS.has(slug)) {
        errors.push(
          `${prefix} slug "${slug}" must be kebab-case (lowercase letters, digits, hyphens)`,
        );
      }
      if (seenSlugs.has(slug)) {
        errors.push(
          `${prefix} duplicate slug "${slug}" (also used in ${seenSlugs.get(slug)})`,
        );
      } else {
        seenSlugs.set(slug, filename);
      }
    }

    if (typeof slug === "string") {
      const id = entryId(slug, legacyIds);
      if (seenIds.has(id)) {
        errors.push(
          `${prefix} duplicate id "${id}" (also used in ${seenIds.get(id)})`,
        );
      } else {
        seenIds.set(id, filename);
      }
    }

    if (
      frontmatter.summary !== undefined &&
      typeof frontmatter.summary !== "string"
    ) {
      errors.push(`${prefix} "summary" must be a string`);
    }

    if (
      frontmatter.image !== undefined &&
      typeof frontmatter.image !== "string"
    ) {
      errors.push(`${prefix} "image" must be a string`);
    }

    if (frontmatter.categories !== undefined) {
      if (
        !Array.isArray(frontmatter.categories) ||
        frontmatter.categories.some((c) => typeof c !== "string")
      ) {
        errors.push(`${prefix} "categories" must be a list of strings`);
      }
    }

    for (const key of ["published", "deleted"]) {
      if (frontmatter[key] !== undefined) {
        errors.push(
          `${prefix} "${key}" is not supported: every entry on main is live. Keep a draft in an open pull request, and delete the file to remove an entry.`,
        );
      }
    }

    const dateValue = frontmatter.date ?? frontmatter.publishedAt;
    if (
      dateValue !== undefined &&
      Number.isNaN(Date.parse(String(dateValue)))
    ) {
      errors.push(
        `${prefix} "date" (${dateValue}) is not a valid date (use YYYY-MM-DD)`,
      );
    } else if (dateValue === undefined) {
      errors.push(`${prefix} "date" is required`);
    }

    if (frontmatter.updated !== undefined) {
      const updated = parseDate(frontmatter.updated);
      const published = resolveDate(frontmatter);
      if (!updated) {
        errors.push(
          `${prefix} "updated" (${frontmatter.updated}) is not a valid date (use YYYY-MM-DD)`,
        );
      } else if (published && updated < published) {
        errors.push(`${prefix} "updated" must not be before "date"`);
      }
    }

    if (
      frontmatter.author !== undefined &&
      typeof frontmatter.author !== "string"
    ) {
      errors.push(`${prefix} "author" must be an email string`);
    }

    if (frontmatter.broadcastCategory !== undefined) {
      const validCategories = ["announcement", "feature", "sdk_update"];
      if (
        typeof frontmatter.broadcastCategory !== "string" ||
        !validCategories.includes(frontmatter.broadcastCategory)
      ) {
        errors.push(
          `${prefix} "broadcastCategory" must be one of: ${validCategories.join(", ")}`,
        );
      }
    }

    if (
      frontmatter.inProductWhatsNew !== undefined &&
      typeof frontmatter.inProductWhatsNew !== "boolean"
    ) {
      errors.push(`${prefix} "inProductWhatsNew" must be true or false`);
    }

    if (frontmatter.platform !== undefined) {
      if (
        !Array.isArray(frontmatter.platform) ||
        frontmatter.platform.some((p) => typeof p !== "string")
      ) {
        errors.push(
          `${prefix} "platform" must be a list of platform slug strings`,
        );
      }
    }

    if (content.trim() === "") {
      errors.push(`${prefix} body content is empty`);
    }
  }

  for (const slug of Object.keys(legacyIds.changelogs)) {
    if (!seenSlugs.has(slug)) {
      errors.push(
        `legacy-ids.json: no entry has the slug "${slug}". If you renamed it, rename the key too, so the entry keeps its id.`,
      );
    }
  }

  return errors;
}

/** Normalize a parsed entry's publish date to a Date or null. */
export function resolveDate(frontmatter) {
  return parseDate(frontmatter.date ?? frontmatter.publishedAt);
}

/** Normalize a frontmatter date value to a Date or null. */
export function parseDate(value) {
  if (value === undefined || value === null) return null;
  const parsed = new Date(String(value));
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

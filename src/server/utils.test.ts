import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { defaultFeedQuery, getFeedPage } from "@/lib/changelog-feed";

vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  connection: vi.fn(),
}));

let temporaryRoot: string;
let contentDirectory: string;
let utils: typeof import("./utils");
let getMarkdownIndex: typeof import("@/app/api/changelog/markdown/route").GET;
let getMarkdownDetail: typeof import("@/app/api/changelog/[slug]/markdown/route").GET;
let getFeed: typeof import("@/app/changelog/feed.xml/route").GET;

async function writeEntry(
  slug: string,
  frontmatter: Record<string, unknown> = {},
  content = "Branch body with **details**.",
) {
  // JSON values are valid YAML, including strings that contain Markdown.
  const fields = {
    title: `Branch ${slug}`,
    date: "2026-10-05",
    ...frontmatter,
  };
  const yaml = Object.entries(fields)
    .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    .join("\n");
  await writeFile(
    path.join(contentDirectory, `${slug}.md`),
    `---\n${yaml}\n---\n${content}\n`,
  );
}

beforeAll(async () => {
  temporaryRoot = await mkdtemp(path.join(tmpdir(), "changelog-test-"));
  contentDirectory = path.join(temporaryRoot, "content", "changelog");
  const cwd = vi.spyOn(process, "cwd").mockReturnValue(temporaryRoot);
  try {
    utils = await import("./utils");
    ({ GET: getMarkdownIndex } = await import(
      "@/app/api/changelog/markdown/route"
    ));
    ({ GET: getMarkdownDetail } = await import(
      "@/app/api/changelog/[slug]/markdown/route"
    ));
    ({ GET: getFeed } = await import("@/app/changelog/feed.xml/route"));
  } finally {
    cwd.mockRestore();
  }
});

beforeEach(async () => {
  await rm(contentDirectory, { recursive: true, force: true });
  await mkdir(contentDirectory, { recursive: true });
  await writeFile(
    path.join(contentDirectory, "legacy-ids.json"),
    JSON.stringify({ changelogs: {}, categories: {} }),
  );
});

afterEach(() => {
  vi.clearAllMocks();
});

afterAll(async () => {
  await rm(temporaryRoot, { recursive: true, force: true });
});

describe("changelog files", () => {
  it("shows file content in the list, detail, and searchable summary", async () => {
    await writeEntry("new-mcp-tools", {
      title: "New MCP tools",
      summary: "Inspect **MCP tools** and [read more](https://example.com).",
      categories: ["MCP"],
      platform: ["javascript"],
      broadcastCategory: "feature",
    });

    const entries = await utils.getChangelogs();
    const detail = await utils.getChangelog("new-mcp-tools");
    const summaries = await utils.getChangelogSummaries();

    expect(entries).toHaveLength(1);
    expect(detail).toMatchObject({
      slug: "new-mcp-tools",
      title: "New MCP tools",
      content: "Branch body with **details**.",
      publishedAt: new Date("2026-10-05T00:00:00Z"),
      categories: [{ name: "MCP" }],
      platform: ["javascript"],
      broadcastCategory: "feature",
      inProductWhatsNew: true,
    });
    expect(summaries).toHaveLength(1);
    expect(summaries[0]).toMatchObject({
      slug: "new-mcp-tools",
      title: "New MCP tools",
    });
    expect(summaries[0].summary).toContain("**MCP tools**");
    expect(summaries[0].searchText).toContain("inspect");
    expect(summaries[0]).not.toHaveProperty("mdxSummary");
  });

  it("uses explicit frontmatter slugs for MDX files in detail and RSS responses", async () => {
    await writeFile(
      path.join(contentDirectory, "draft-filename.mdx"),
      [
        "---",
        "title: New MCP tools",
        "slug: new-mcp-tools",
        "summary: New tools from this branch.",
        "date: 2026-10-05",
        "categories: [MCP]",
        "---",
        "<section>New **MCP** tools.</section>",
      ].join("\n"),
    );

    expect(await utils.getChangelog("new-mcp-tools")).toMatchObject({
      title: "New MCP tools",
      content: "<section>New **MCP** tools.</section>",
    });
    expect(await utils.getChangelog("draft-filename")).toBeNull();

    const response = await getFeed();
    const xml = await response.text();
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("application/xml");
    expect(xml).toContain("<title><![CDATA[New MCP tools]]></title>");
    expect(xml).toContain(
      "<link>https://sentry.io/changelog/new-mcp-tools/</link>",
    );
    // Feed readers would show every entry as new if the guid changed.
    expect(xml).toMatch(
      /<guid[^>]*>https:\/\/sentry\.io\/changelog\/new-mcp-tools<\/guid>/,
    );
    expect(xml).toContain("New tools from this branch.");
    expect(xml).not.toContain("draft-filename");
  });

  it("rejects the old published flag, so a draft cannot go live by mistake", async () => {
    await writeEntry("draft", { published: false });

    await expect(utils.getChangelogs()).rejects.toThrow(
      /"published" is not supported/,
    );
  });

  it("keeps an entry with inProductWhatsNew false on the site", async () => {
    await writeEntry("notice", { inProductWhatsNew: false });

    expect(await utils.getChangelog("notice")).toMatchObject({
      slug: "notice",
      inProductWhatsNew: false,
    });
  });

  it("rejects a inProductWhatsNew value that is not a boolean", async () => {
    await writeEntry("notice", { inProductWhatsNew: "false" });

    await expect(utils.getChangelogs()).rejects.toThrow(
      /"inProductWhatsNew" must be true or false/,
    );
  });

  it("links an entry to its neighbors, then to entries that share its category", async () => {
    await writeEntry("newest", { date: "2026-10-06" });
    await writeEntry("newer", { date: "2026-10-05" });
    await writeEntry("current", { date: "2026-10-04", categories: ["Replay"] });
    await writeEntry("older", { date: "2026-10-03", categories: ["REPLAY"] });
    await writeEntry("related", { date: "2026-09-01", categories: ["REPLAY"] });

    const slugs = async (slug: string) => {
      const links = await utils.getEntryLinks(slug);
      return {
        newer: links?.newer?.slug,
        older: links?.older?.slug,
        list: links?.list.map((entry) => entry.slug),
      };
    };

    expect(await slugs("current")).toEqual({
      newer: "newer",
      older: "older",
      list: ["related"],
    });
    // Without a shared category, the newest entries fill the list.
    expect(await slugs("newest")).toEqual({
      newer: undefined,
      older: "newer",
      list: ["current", "older", "related"],
    });
  });

  it("keeps database ids, which getsentry uses to match broadcasts", async () => {
    await writeFile(
      path.join(contentDirectory, "legacy-ids.json"),
      JSON.stringify({
        changelogs: { "old-entry": "clx0database0id" },
        categories: { MCP: "database-category-mcp" },
      }),
    );
    await writeEntry("old-entry", { categories: ["MCP"] });
    await writeEntry("new-entry", { categories: ["New category"] });

    const entries = await utils.getChangelogs();
    const oldEntry = entries.find(({ slug }) => slug === "old-entry");
    const newEntry = entries.find(({ slug }) => slug === "new-entry");

    expect(oldEntry).toMatchObject({
      id: "clx0database0id",
      categories: [{ id: "database-category-mcp", name: "MCP" }],
    });
    // Derived from the slug, so it never changes. Sentry stores it in a
    // VarChar(32).
    expect(newEntry?.id).toBe("b59cf1237a5c456065eb8f38");
    expect(newEntry?.categories).toEqual([
      { id: "New category", name: "New category", deleted: false },
    ]);
  });

  it("rejects an entry without a date, and a renamed legacy slug", async () => {
    await writeFile(
      path.join(contentDirectory, "no-date.md"),
      "---\ntitle: No date\n---\nBody.\n",
    );
    await expect(utils.getChangelogs()).rejects.toThrow(/"date" is required/);

    await rm(path.join(contentDirectory, "no-date.md"));
    await writeFile(
      path.join(contentDirectory, "legacy-ids.json"),
      JSON.stringify({ changelogs: { "old-slug": "clx0" }, categories: {} }),
    );
    await writeEntry("new-slug");
    await expect(utils.getChangelogs()).rejects.toThrow(
      /no entry has the slug "old-slug"/,
    );
  });

  it("rejects invalid frontmatter", async () => {
    await writeEntry("invalid", { title: ["not a string"] });

    await expect(utils.getChangelogs()).rejects.toThrow(/title/);
    await expect(utils.getChangelog("invalid")).rejects.toThrow(/title/);
  });

  it("ignores README and template files with no frontmatter", async () => {
    await writeFile(
      path.join(contentDirectory, "README.md"),
      "Documentation, not an entry.",
    );
    await writeFile(
      path.join(contentDirectory, "_template.md"),
      "Template, not an entry.",
    );
    await writeEntry("published-entry");

    expect((await utils.getChangelogs()).map((entry) => entry.slug)).toEqual([
      "published-entry",
    ]);
  });

  it("serves the same content through the Copy page Markdown routes", async () => {
    await writeEntry(
      "new-mcp-tools",
      { title: "New MCP tools", summary: "Branch summary." },
      "Branch **MCP** body.",
    );

    const index = await getMarkdownIndex();
    const detail = await getMarkdownDetail(
      new Request("https://example.com/api/changelog/new-mcp-tools/markdown"),
      {
        params: Promise.resolve({ slug: "new-mcp-tools" }),
      },
    );

    expect(index.status).toBe(200);
    expect(await index.text()).toContain(
      "[New MCP tools](https://sentry.io/changelog/new-mcp-tools/)",
    );
    expect(detail.status).toBe(200);
    expect(detail.headers.get("Link")).toBe(
      '<https://sentry.io/changelog/new-mcp-tools/>; rel="canonical"',
    );
    const markdown = await detail.text();
    expect(markdown).toContain(
      "Source: https://sentry.io/changelog/new-mcp-tools/\n",
    );
    expect(markdown).toContain("Branch **MCP** body.");
  });
});

describe("feed filtering and page boundaries", () => {
  it("searches summary text without matching missing summaries as undefined", async () => {
    await writeEntry("summary-search", {
      summary: "A unique breadcrumbneedle detail",
    });
    await writeEntry("empty-summary");
    const entries = await utils.getChangelogSummaries();
    expect(
      getFeedPage(entries, {
        ...defaultFeedQuery,
        search: "breadcrumbneedle",
      }).entries.map(({ slug }) => slug),
    ).toEqual(["summary-search"]);
    expect(
      getFeedPage(entries, { ...defaultFeedQuery, search: "undefined" })
        .entries,
    ).toEqual([]);
  });

  it("clamps invalid pages and keeps matching month options in publication order", async () => {
    for (let i = 0; i < 12; i++)
      await writeEntry(`entry-${i}`, {
        date: i < 2 ? "2026-10-05" : "2026-09-05",
      });
    const entries = await utils.getChangelogSummaries();
    for (const page of [0, -1, NaN]) {
      expect(getFeedPage(entries, { ...defaultFeedQuery, page }).page).toBe(1);
      expect(
        getFeedPage(entries, { ...defaultFeedQuery, page }).entries,
      ).toHaveLength(10);
    }
    expect(
      getFeedPage(entries, { ...defaultFeedQuery, page: 999 }).entries,
    ).toHaveLength(2);
    const october = getFeedPage(entries, {
      ...defaultFeedQuery,
      month: "October 2026",
      page: 99,
    });
    expect(october.page).toBe(1);
    expect(october.entries).toHaveLength(2);
    expect(october.months).toEqual(["October 2026", "September 2026"]);
  });

  it("keeps the selected month listed when the search has no match in it", async () => {
    await writeEntry("november", { date: "2026-11-05" });
    await writeEntry("october", { date: "2026-10-05" });
    await writeEntry("september", {
      date: "2026-09-05",
      summary: "A unique breadcrumbneedle detail",
    });
    const entries = await utils.getChangelogSummaries();
    const result = getFeedPage(entries, {
      ...defaultFeedQuery,
      month: "October 2026",
      search: "breadcrumbneedle",
    });
    expect(result.entries).toEqual([]);
    expect(result.months).toEqual(["October 2026", "September 2026"]);
  });
});

import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Changelog } from "@/server/utils";

vi.mock("@sentry/nextjs", () => ({ captureException: vi.fn() }));

const getChangelogs = vi.hoisted(() => vi.fn());
vi.mock("@/server/utils", () => ({ getChangelogs }));

const { GET } = await import("./route");

function entry(slug: string, fields: Partial<Changelog> = {}): Changelog {
  return {
    id: `id-${slug}`,
    title: `Title ${slug}`,
    slug,
    summary: `Summary ${slug}`,
    image: null,
    content: "Body",
    publishedAt: new Date("2024-01-15T00:00:00Z"),
    updatedAt: null,
    platform: [],
    broadcastCategory: null,
    inProductWhatsNew: true,
    categories: [],
    ...fields,
  };
}

async function slugs(query: string) {
  const response = await GET(
    new Request(`http://localhost/api/changelogs${query}`),
  );
  return (await response.json()).map(({ slug }: { slug: string }) => slug);
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("GET /api/changelogs", () => {
  it("returns the public fields that getsentry reads", async () => {
    getChangelogs.mockResolvedValue([
      entry("a", {
        platform: ["javascript"],
        broadcastCategory: "feature",
        categories: [{ id: "cat-1", name: "SDK", deleted: false }],
      }),
    ]);

    const response = await GET(new Request("http://localhost/api/changelogs"));

    expect(await response.json()).toEqual([
      {
        id: "id-a",
        title: "Title a",
        slug: "a",
        summary: "Summary a",
        image: null,
        content: "Body",
        publishedAt: "2024-01-15T00:00:00.000Z",
        updatedAt: null,
        platform: ["javascript"],
        broadcastCategory: "feature",
        inProductWhatsNew: true,
        categories: [{ id: "cat-1", name: "SDK", deleted: false }],
      },
    ]);
  });

  it("leaves out entries that opt out of What's New", async () => {
    getChangelogs.mockResolvedValue([
      entry("shown"),
      entry("hidden", { inProductWhatsNew: false }),
    ]);

    expect(await slugs("")).toEqual(["shown"]);
  });

  it("filters by category name", async () => {
    getChangelogs.mockResolvedValue([
      entry("sdk", { categories: [{ id: "c", name: "SDK", deleted: false }] }),
      entry("other"),
    ]);

    expect(await slugs("?category=SDK")).toEqual(["sdk"]);
  });

  it("filters by an inclusive date range", async () => {
    getChangelogs.mockResolvedValue([
      entry("late", { publishedAt: new Date("2024-03-01T00:00:00Z") }),
      entry("middle", { publishedAt: new Date("2024-02-01T00:00:00Z") }),
      entry("early", { publishedAt: new Date("2024-01-01T00:00:00Z") }),
    ]);

    expect(await slugs("?from=2024-02-01&to=2024-03-01")).toEqual([
      "late",
      "middle",
    ]);
  });

  it("includes the full UTC day for a date-only upper bound", async () => {
    getChangelogs.mockResolvedValue([
      entry("next-day", { publishedAt: new Date("2025-01-01T00:00:00Z") }),
      entry("evening", { publishedAt: new Date("2024-12-31T18:30:00Z") }),
      entry("midnight", { publishedAt: new Date("2024-12-31T00:00:00Z") }),
      entry("before", { publishedAt: new Date("2024-12-30T23:00:00Z") }),
    ]);

    expect(await slugs("?from=2024-12-31&to=2024-12-31")).toEqual([
      "evening",
      "midnight",
    ]);
  });

  it("keeps an explicit timestamp as an inclusive instant", async () => {
    getChangelogs.mockResolvedValue([
      entry("after", { publishedAt: new Date("2024-12-31T12:00:01Z") }),
      entry("exact", { publishedAt: new Date("2024-12-31T12:00:00Z") }),
      entry("before", { publishedAt: new Date("2024-12-31T11:59:59Z") }),
    ]);

    expect(
      await slugs(`?to=${encodeURIComponent("2024-12-31T14:00:00+02:00")}`),
    ).toEqual(["exact", "before"]);
  });

  it.each([
    "from",
    "to",
  ])("returns 400 for an invalid '%s' date", async (key) => {
    const response = await GET(
      new Request(`http://localhost/api/changelogs?${key}=invalid`),
    );

    expect(response.status).toBe(400);
    expect((await response.json()).error).toBe(`Invalid '${key}' date format`);
  });

  it("searches title and summary without case and with collapsed spaces", async () => {
    getChangelogs.mockResolvedValue([
      entry("title", { title: "Faster Traces" }),
      entry("summary", { summary: "Traces now load faster" }),
      entry("content", { content: "faster traces" }),
    ]);

    expect(await slugs("?search=faster%20%20traces")).toEqual(["title"]);
    expect(await slugs("?search=LOAD")).toEqual(["summary"]);
  });

  it("pages with limit and offset, and clamps bad values", async () => {
    getChangelogs.mockResolvedValue(
      Array.from({ length: 120 }, (_, i) => entry(`e${i}`)),
    );

    expect(await slugs("?limit=2&offset=3")).toEqual(["e3", "e4"]);
    expect(await slugs("")).toHaveLength(20);
    expect(await slugs("?limit=500")).toHaveLength(100);
    expect(await slugs("?limit=-5&offset=-10")).toEqual(["e0"]);
  });

  it("returns 500 without details when loading fails", async () => {
    const { captureException } = await import("@sentry/nextjs");
    getChangelogs.mockRejectedValue(new Error("Sensitive detail"));

    const response = await GET(new Request("http://localhost/api/changelogs"));
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data).toEqual({ error: "Failed to fetch changelogs" });
    expect(captureException).toHaveBeenCalled();
  });
});

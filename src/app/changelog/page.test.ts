import { expect, it, vi } from "vitest";

const getChangelogSummaries = vi.hoisted(() => vi.fn());
vi.mock("@/server/utils", () => ({ getChangelogSummaries }));
vi.mock("./feed", () => ({ ChangelogFeed: () => null }));
vi.mock("./header", () => ({ default: () => null }));

const { generateMetadata } = await import("./page");

// A wrong canonical is invisible on the page, and it takes the older entries
// out of search results.
it.each([
  [{}, ""],
  [{ page: "2" }, "?page=2"],
  [{ page: "999" }, "?page=3"],
  [{ page: "2", search: "entry" }, ""],
])("%j has the canonical URL /changelog/%s", async (searchParams, query) => {
  getChangelogSummaries.mockResolvedValue(
    Array.from({ length: 25 }, (_, i) => ({
      slug: `entry-${i}`,
      categories: [],
      month: "October 2026",
      searchText: "entry",
    })),
  );

  const { alternates } = await generateMetadata({
    searchParams: Promise.resolve(searchParams as Record<string, string>),
  });

  expect(alternates?.canonical).toBe(`https://sentry.io/changelog/${query}`);
});

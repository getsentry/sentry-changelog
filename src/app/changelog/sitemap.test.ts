import { expect, it, vi } from "vitest";

const getChangelogs = vi.hoisted(() => vi.fn());
vi.mock("@/server/utils", () => ({ getChangelogs }));

const { default: sitemap } = await import("./sitemap");

it("lists the index and every entry at its canonical URL", async () => {
  const newer = new Date("2026-10-05T00:00:00Z");
  const older = new Date("2024-01-15T00:00:00Z");
  const edited = new Date("2026-10-08T00:00:00Z");
  getChangelogs.mockResolvedValue([
    { slug: "newer", publishedAt: newer, updatedAt: null },
    // Left out of the in-product list, but still on the site.
    {
      slug: "older",
      publishedAt: older,
      updatedAt: edited,
      inProductWhatsNew: false,
    },
  ]);

  expect(await sitemap()).toEqual([
    { url: "https://sentry.io/changelog/", lastModified: edited },
    { url: "https://sentry.io/changelog/newer/", lastModified: newer },
    { url: "https://sentry.io/changelog/older/", lastModified: edited },
  ]);
});

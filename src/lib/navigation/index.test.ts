import { describe, expect, it } from "vitest";
import header from "./header.json";
import { getHeaderMenuEntries, menuRowsFor, menuWrapsLinks } from "./index";
import { isOffSiteHref } from "./off-site-link";
import type { NavigationItem } from "./types";

const TOKEN = /\{\w+\}/;
const entries = getHeaderMenuEntries();
const links = entries.flatMap(
  (entry) =>
    entry.columns?.flatMap((column) =>
      column.groups.flatMap((group) => group.links),
    ) ?? [],
);

const walk = (items: NavigationItem[]): NavigationItem[] =>
  items.flatMap((item) => [
    item,
    ...walk(item.menuItemsCollection?.items ?? []),
    ...walk(item.columnsCollection?.items ?? []),
  ]);

describe("getHeaderMenuEntries", () => {
  it("lists the sentry.io menus, then Sign in", () => {
    expect(entries.map((entry) => entry.label)).toEqual([
      "Platform",
      "Solutions",
      "Resources",
      "Docs",
      "Pricing",
      "Sign in",
    ]);
  });

  it("tags every entry with its Plausible goal", () => {
    expect(entries.map((entry) => entry.eventName)).toEqual([
      "Nav Click Product",
      "Nav Click Solutions",
      "Nav Click Resources",
      "Nav Click Docs",
      "Nav Click Pricing",
      "Nav Click SignIn",
    ]);
  });

  it("gives every link a label and an absolute href", () => {
    for (const link of links) {
      expect(link.label).not.toBe("");
      expect(link.href).toMatch(/^https:\/\//);
    }
  });

  it("shows fallback copy in place of tokens", () => {
    const link = links.find(
      ({ href }) => href === "https://sentry.io/integrations/",
    );
    expect(link?.label).toBe("See all integrations");
    expect(link?.ariaLabel).toBeUndefined();
    for (const { ariaLabel, label } of links) {
      expect(label).not.toMatch(TOKEN);
      expect(ariaLabel ?? "").not.toMatch(TOKEN);
    }
  });

  it("splits a long flat menu into two columns", () => {
    const solutions = entries.find((entry) => entry.label === "Solutions");
    expect(solutions && menuWrapsLinks(solutions)).toBe(true);
    expect(menuRowsFor(12)).toBe(6);
    expect(menuRowsFor(11)).toBe(11);
  });
});

describe("header.json", () => {
  it("gives every tokenized cta fallback copy", () => {
    const tokenized = walk(header.menuItems as NavigationItem[]).filter(
      (item) => item.cta && TOKEN.test(item.cta),
    );
    expect(tokenized.length).toBeGreaterThan(0);
    for (const item of tokenized) {
      expect(item.ctaFallback, item.cta).toEqual(expect.any(String));
    }
  });
});

describe("isOffSiteHref", () => {
  it("keeps sentry.io in this tab and treats its subdomains as other sites", () => {
    expect(isOffSiteHref("https://sentry.io/pricing/")).toBe(false);
    expect(isOffSiteHref("/changelog/")).toBe(false);
    expect(isOffSiteHref("https://docs.sentry.io/")).toBe(true);
    expect(isOffSiteHref("https://syntax.fm/")).toBe(true);
  });
});

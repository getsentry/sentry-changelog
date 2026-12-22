import { describe, expect, it } from "vitest";
import { decorateHref, getMarketingParams } from "./link-params";

const PAGE = "https://sentry.io/changelog/";

describe("getMarketingParams", () => {
  it("keeps marketing params and drops the page's own", () => {
    const params = getMarketingParams(
      `${PAGE}?utm_source=news&promo=abc&page=2&GCLID=x1`,
      "",
    );
    expect(Object.fromEntries(params)).toEqual({
      gclid: "x1",
      promo: "abc",
      utm_source: "news",
    });
  });

  it("records a referrer from another site, without its ad params", () => {
    const params = getMarketingParams(PAGE, "https://example.com/?gclid=1&a=2");
    expect(params.get("original_referrer")).toBe("https://example.com/?a=2");
  });

  it("ignores its own pages and malformed referrers", () => {
    expect(getMarketingParams(PAGE, "https://sentry.io/welcome/").size).toBe(0);
    expect(getMarketingParams(PAGE, "not a url").size).toBe(0);
  });

  it("prefers an original_referrer already on the URL", () => {
    const params = getMarketingParams(
      `${PAGE}?original_referrer=https%3A%2F%2Ffirst.com%2F`,
      "https://second.com/",
    );
    expect(params.get("original_referrer")).toBe("https://first.com/");
  });
});

describe("decorateHref", () => {
  const params = new Map([
    ["utm_source", "news"],
    ["gclid", "x1"],
  ]);

  it("sends ad click IDs to Sentry domains only", () => {
    expect(decorateHref("https://sentry.io/signup/", params)).toBe(
      "https://sentry.io/signup/?utm_source=news&gclid=x1",
    );
    expect(decorateHref("https://docs.sentry.io/", params)).toContain("gclid");
    expect(decorateHref("https://syntax.fm/", params)).toBe(
      "https://syntax.fm/?utm_source=news",
    );
    expect(decorateHref("https://notsentry.io/", params)).not.toContain(
      "gclid",
    );
  });

  it("keeps the link's own params and hash", () => {
    expect(
      decorateHref("https://sentry.io/a/?utm_source=nav&b=1#c", params),
    ).toBe("https://sentry.io/a/?utm_source=nav&b=1&gclid=x1#c");
  });

  it("leaves the href alone without params or for other schemes", () => {
    expect(decorateHref("https://sentry.io", new Map())).toBe(
      "https://sentry.io",
    );
    expect(decorateHref("mailto:a@b.co", params)).toBe("mailto:a@b.co");
    expect(decorateHref("#main", params)).toBe("#main");
  });
});

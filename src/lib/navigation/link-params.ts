// Carries marketing params from the landing URL onto the nav's links, so
// attribution survives navigation. Follows
// packages/site/src/utils/link-decorator.ts in getsentry/marketing-sites.

const SYNCED_PARAMS = new Set([
  "code",
  "promo",
  "promo_code",
  "promo_name",
  "original_referrer",
]);

/**
 * Ad click IDs are normalized to lowercase and only go to Sentry domains,
 * never to other sites.
 */
const AD_PARAMS = new Set(["wbraid", "gbraid", "gclid"]);

export type MarketingParams = ReadonlyMap<string, string>;

function stripAdParams(url: string): string {
  try {
    const parsed = new URL(url);
    for (const key of Array.from(parsed.searchParams.keys())) {
      if (AD_PARAMS.has(key.toLowerCase())) {
        parsed.searchParams.delete(key);
      }
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

/** The page's own params, plus the referrer when another site sent the visit. */
export function getMarketingParams(
  pageUrl: string,
  referrer: string,
): MarketingParams {
  const page = new URL(pageUrl);
  const params = new Map<string, string>();

  for (const [key, value] of page.searchParams) {
    const lowerKey = key.toLowerCase();
    if (lowerKey === "original_referrer") {
      // This value can travel to any site, so it can't hold ad params.
      params.set(lowerKey, stripAdParams(value));
    } else if (AD_PARAMS.has(lowerKey)) {
      params.set(lowerKey, value);
    } else if (lowerKey.startsWith("utm_") || SYNCED_PARAMS.has(lowerKey)) {
      params.set(key, value);
    }
  }

  if (referrer && !params.has("original_referrer")) {
    try {
      if (new URL(referrer).origin !== page.origin) {
        params.set("original_referrer", stripAdParams(referrer));
      }
    } catch {
      // A malformed referrer carries no attribution.
    }
  }

  return params;
}

function isSentryHost(hostname: string): boolean {
  return hostname === "sentry.io" || hostname.endsWith(".sentry.io");
}

/** Adds the params to an absolute link. Ones already on the link win. */
export function decorateHref(href: string, params: MarketingParams): string {
  if (params.size === 0) {
    return href;
  }
  try {
    const url = new URL(href);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return href;
    }
    for (const [key, value] of params) {
      const allowed = !AD_PARAMS.has(key) || isSentryHost(url.hostname);
      if (allowed && !url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    }
    return url.toString();
  } catch {
    return href;
  }
}

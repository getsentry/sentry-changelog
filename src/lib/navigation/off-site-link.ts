const ABSOLUTE_HREF = /^https?:\/\//i;

/** The marketing site, which also serves /changelog/. Links to it stay in this tab. */
const MARKETING_HOSTS = new Set(["sentry.io", "www.sentry.io"]);

/**
 * True for an absolute link to another site. sentry.io subdomains such as
 * docs, status, blog, and sandbox are separate sites and open in a new tab.
 */
export function isOffSiteHref(href: string): boolean {
  if (!ABSOLUTE_HREF.test(href)) {
    return false;
  }
  try {
    return !MARKETING_HOSTS.has(new URL(href).hostname);
  } catch {
    return false;
  }
}

import type { Changelog } from "@/server/utils";

// The same Organization as in packages/site/src/lib/structured-data.ts in
// getsentry/marketing-sites, so search engines see one Sentry across sentry.io.
const SENTRY = {
  "@id": "https://sentry.io/#organization",
  "@type": "Organization",
  logo: "https://sentry.io/astro-assets/sentry-logo.svg",
  name: "Sentry",
  url: "https://sentry.io/welcome/",
};

/** The entry as schema.org JSON-LD, which search engines read for its date. */
export function EntryStructuredData({ changelog }: { changelog: Changelog }) {
  const url = `https://sentry.io/changelog/${changelog.slug}/`;
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    // Not the frontmatter's author: that is a private email address.
    author: SENTRY,
    dateModified: changelog.updatedAt ?? changelog.publishedAt,
    datePublished: changelog.publishedAt,
    description: changelog.summary ?? undefined,
    headline: changelog.title,
    image: changelog.image
      ? new URL(changelog.image, "https://sentry.io").href
      : undefined,
    mainEntityOfPage: url,
    publisher: SENTRY,
    url,
  };
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON with "<" escaped, so a "</script>" in an entry can't close the tag
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}

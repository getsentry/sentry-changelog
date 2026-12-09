import { feedParsers } from "./changelog-feed";

// The Markdown route for a changelog page, or null when the page has no
// Markdown version. Paths keep their trailing slash (trailingSlash: true).
//   /changelog/        -> /api/changelog/markdown/
//   /changelog/<slug>/ -> /api/changelog/<slug>/markdown/
// The Markdown index is the unfiltered first page, so a filtered or paginated
// index (?page=2, ?search=…) has none; other params such as utm_source don't
// change the page. Deeper paths have none either.
export function markdownRouteFor(url: URL): string | null {
  if (url.pathname === "/changelog/") {
    const filtered = Object.keys(feedParsers).some((key) =>
      url.searchParams.has(key),
    );
    return filtered ? null : "/api/changelog/markdown/";
  }
  const slug = /^\/changelog\/([^/]+)\/$/.exec(url.pathname)?.[1];
  // /changelog/markdown/ is the index's Markdown copy, not a post.
  if (!slug || slug.startsWith("_") || slug === "markdown") return null;
  return `/api/changelog/${slug}/markdown/`;
}

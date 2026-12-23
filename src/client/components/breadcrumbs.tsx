import Link from "next/link";

/**
 * The trail over an entry's title. Follows
 * packages/site/src/components/molecules/breadcrumb-trail.astro in
 * getsentry/marketing-sites. The entry's own title is the heading below, so
 * the trail holds only its parent.
 */
export function Breadcrumbs() {
  return (
    <nav aria-label="Breadcrumb">
      <Link
        className="font-sans text-sm font-medium tracking-wider uppercase underline underline-offset-4 transition-colors duration-150 hover:decoration-(--c-gray-400) focus-visible:[outline:var(--focus-ring)]"
        href="/changelog/"
        prefetch={true}
      >
        Changelog
      </Link>
    </nav>
  );
}

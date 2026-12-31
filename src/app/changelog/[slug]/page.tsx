import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryRow, LIST_LABEL } from "@/client/components/entryRow";
import {
  type Changelog,
  getChangelog,
  getChangelogs,
  getEntryLinks,
} from "@/server/utils";
import { ChangelogArticle } from "./changelogArticle";
import { EntryStructuredData } from "./structuredData";

export async function generateStaticParams() {
  return (await getChangelogs()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  let changelog: Changelog | null = null;
  try {
    changelog = await getChangelog(params.slug);
  } catch (_e) {
    return { title: (await parent).title };
  }

  return {
    title: changelog?.title,
    description: changelog?.summary,
    alternates: {
      canonical: `https://sentry.io/changelog/${params.slug}`,
    },
    openGraph: {
      type: "article",
      siteName: "Sentry",
      url: `https://sentry.io/changelog/${params.slug}`,
      publishedTime: changelog?.publishedAt.toISOString(),
      modifiedTime: changelog?.updatedAt?.toISOString(),
      images: changelog?.image || (await parent).openGraph?.images,
    },
  };
}

export default async function ChangelogEntry(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const changelog = await getChangelog(params.slug);

  if (!changelog) {
    notFound();
  }

  return (
    <ChangelogArticle changelog={changelog}>
      <EntryStructuredData changelog={changelog} />
      <MoreEntries slug={params.slug} />
    </ChangelogArticle>
  );
}

async function MoreEntries({ slug }: { slug: string }) {
  "use cache";
  const links = await getEntryLinks(slug);
  if (!links) return null;
  const { hasRelated, list, newer, older } = links;
  return (
    <>
      {list.length > 0 && (
        <section aria-labelledby="more-heading" className="pt-20">
          <h2 className={LIST_LABEL} id="more-heading">
            {hasRelated ? "Related entries" : "Recent entries"}
          </h2>
          <ul className="list-none p-0">
            {list.map((entry) => (
              <li key={entry.slug}>
                <EntryRow
                  date={entry.publishedAt}
                  slug={entry.slug}
                  title={entry.title}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
      {(older || newer) && (
        <nav
          aria-label="Older and newer entries"
          className="grid gap-6 border-t border-(--c-gray-600) pt-6 sm:grid-cols-2"
        >
          {older && <NeighborLink entry={older} label="← Older" />}
          {newer && (
            <NeighborLink
              className="sm:col-start-2 sm:text-end"
              entry={newer}
              label="Newer →"
            />
          )}
        </nav>
      )}
    </>
  );
}

function NeighborLink({
  className = "",
  entry,
  label,
}: {
  className?: string;
  entry: { slug: string; title: string };
  label: string;
}) {
  return (
    <Link
      className={`flex flex-col gap-2 no-underline focus-visible:[outline:var(--focus-ring)] ${className}`}
      href={`/changelog/${entry.slug}`}
    >
      <span className="text-xs font-medium tracking-wider text-(--c-gray-400) uppercase">
        {label}
      </span>
      <span className="text-[1.0625rem] leading-[1.3] font-bold text-(--c-white)">
        {entry.title}
      </span>
    </Link>
  );
}

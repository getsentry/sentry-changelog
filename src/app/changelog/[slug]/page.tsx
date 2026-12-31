import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { EntryRow, LIST_LABEL } from "@/client/components/entryRow";
import {
  type Changelog,
  getChangelog,
  getChangelogs,
  getRecentChangelogs,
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
      <RecentEntries slug={params.slug} />
    </ChangelogArticle>
  );
}

async function RecentEntries({ slug }: { slug: string }) {
  "use cache";
  const relatedEntries = (await getRecentChangelogs())
    .filter((entry) => entry.slug !== slug)
    .slice(0, 3);
  if (relatedEntries.length === 0) return null;
  return (
    <section aria-labelledby="recent-heading" className="pt-20">
      <h2 className={LIST_LABEL} id="recent-heading">
        Recent entries
      </h2>
      <ul className="list-none p-0">
        {relatedEntries.map((entry) => (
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
  );
}

import * as Sentry from "@sentry/nextjs";
import type { Root, RootContent } from "hast";
import { cacheLife } from "next/cache";
import { compileMDX } from "next-mdx-remote/rsc";
import { EntryRow, LIST_LABEL } from "@/client/components/entryRow";
import { ChangelogFilters, FeedPagination } from "@/client/components/list";
import { ButtonLink } from "@/client/components/ui/button";
import {
  type ChangelogSummary,
  type FeedQuery,
  getFeedPage,
} from "@/lib/changelog-feed";
import remarkStripUnsafeHtml from "@/server/remark-strip-unsafe-html";
import { getChangelogSummaries } from "@/server/utils";

const stripLinks = () => (tree: Root) => {
  function walk(node: Root | RootContent) {
    if (node.type === "element" && node.tagName === "a") {
      node.tagName = "span";
      node.properties = {};
    }
    if ("children" in node) node.children.forEach(walk);
  }
  walk(tree);
};

async function Summary({ slug, summary }: { slug: string; summary: string }) {
  "use cache";
  cacheLife("max");
  try {
    const { content } = await compileMDX({
      source: summary,
      options: {
        mdxOptions: {
          remarkPlugins: [remarkStripUnsafeHtml],
          rehypePlugins: [stripLinks],
        },
      },
    });
    return content;
  } catch (error) {
    Sentry.captureException(error, {
      tags: { changelog_stage: "getChangelogSummaries" },
      extra: { slug },
    });
    return <p>{summary}</p>;
  }
}

/** Consecutive entries from the same month, in feed order. */
function groupByMonth(entries: ChangelogSummary[]) {
  const groups: { entries: ChangelogSummary[]; month: string }[] = [];
  for (const entry of entries) {
    const group = groups.at(-1);
    if (group?.month === entry.month) {
      group.entries.push(entry);
    } else {
      groups.push({ entries: [entry], month: entry.month });
    }
  }
  return groups;
}

export async function ChangelogFeed({ query }: { query: FeedQuery }) {
  "use cache";
  const result = getFeedPage(await getChangelogSummaries(), query);

  return (
    <div className="section-container pt-8">
      <ChangelogFilters months={result.months} query={query} />
      <div className="flex flex-col gap-10 pt-10">
        {groupByMonth(result.entries).map(({ entries, month }) => (
          <section key={month}>
            <h2 className={LIST_LABEL}>{month}</h2>
            <ul className="list-none p-0">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <EntryRow
                    categories={entry.categories}
                    date={entry.publishedAt}
                    slug={entry.slug}
                    title={entry.title}
                  >
                    <Summary slug={entry.slug} summary={entry.summary} />
                  </EntryRow>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {result.entries.length === 0 && (
          <div className="flex flex-col items-start gap-6">
            <p>No entries match these filters.</p>
            <ButtonLink href="/changelog/" variant="outline">
              Clear filters
            </ButtonLink>
          </div>
        )}
      </div>
      {result.totalPages > 1 && (
        <div className="pt-14">
          <FeedPagination
            query={{ ...query, page: result.page }}
            totalPages={result.totalPages}
          />
        </div>
      )}
    </div>
  );
}

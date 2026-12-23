import * as Sentry from "@sentry/nextjs";
import { cacheLife } from "next/cache";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/client/components/breadcrumbs";
import { ChangelogImage } from "@/client/components/changelogImage";
import { CodeBlock } from "@/client/components/codeBlock";
import { CopyPageMenu } from "@/client/components/copyPageMenu";
import { DateComponent } from "@/client/components/date";
import { PromoBox } from "@/client/components/promoBox";
import { ShareMenu } from "@/client/components/shareMenu";
import { mdxOptions } from "@/server/mdxOptions";
import type { getChangelog } from "@/server/utils";

function estimateReadTime(content: string | null | undefined): string {
  if (!content) return "";
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export async function ChangelogArticle({
  changelog,
  children,
}: {
  changelog: NonNullable<Awaited<ReturnType<typeof getChangelog>>>;
  children?: ReactNode;
}) {
  const readTime = estimateReadTime(changelog.content);

  return (
    <div className="section-container pt-14 lg:grid-12">
      <div className="flex min-w-0 flex-col lg:col-span-10 lg:col-start-2">
        <article aria-labelledby="entry-title">
          <div className="flex flex-col gap-6">
            <Breadcrumbs />
            <h1
              className="font-heading text-[2.5rem] leading-[0.9] text-pretty wrap-break-word uppercase md:text-[3.5rem] xl:text-[4.25rem]"
              id="entry-title"
            >
              {changelog.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <p className="text-sm font-medium tracking-wider text-(--c-gray-400) uppercase">
                <DateComponent date={changelog.publishedAt} />
                {readTime && ` · ${readTime}`}
              </p>
              <div className="flex items-center gap-3 sm:ms-auto">
                <CopyPageMenu
                  entry={{
                    content: changelog.content,
                    slug: changelog.slug,
                    title: changelog.title,
                  }}
                />
                <ShareMenu slug={changelog.slug} title={changelog.title} />
              </div>
            </div>
          </div>

          {changelog.image && (
            <div className="pt-12">
              <ChangelogImage alt={changelog.title} src={changelog.image} />
            </div>
          )}

          <div className="prose prose-post mt-12 min-w-0">
            <ArticleBody content={changelog.content} slug={changelog.slug} />
          </div>
        </article>

        <div className="pt-14">
          <PromoBox />
        </div>

        {children}
      </div>
    </div>
  );
}

async function ArticleBody({
  slug,
  content,
}: {
  slug: string;
  content: string | null;
}) {
  "use cache";
  cacheLife("max");
  try {
    const compiled = await compileMDX({
      components: { pre: CodeBlock },
      source: content ?? "No content found.",
      options: { mdxOptions } as any,
    });
    return compiled.content;
  } catch (error) {
    Sentry.captureException(error, {
      tags: { changelog_stage: "changelogDetailMdx" },
      extra: { slug },
    });
    return <p>This entry could not be displayed.</p>;
  }
}

import Link from "next/link";
import type { ReactNode } from "react";
import { DateComponent } from "./date";
import { ChevronDownIcon } from "./ui/icons";

/** A list section's heading: a month in the feed, or "Related entries". */
export const LIST_LABEL =
  "pb-4 font-sans text-sm leading-[1.2] font-bold tracking-wider text-(--c-white) uppercase";

const ROW =
  "relative flex flex-col gap-2 border-t border-(--c-gray-600) py-4 md:flex-row md:items-start md:gap-6";

/**
 * One entry in a list. Follows apps/blog/src/components/blog/PostRow.astro in
 * getsentry/marketing-sites. The title's link covers the whole row and reaches
 * a little past its sides, so the focus ring clears the date.
 */
export function EntryRow({
  categories = [],
  children,
  date,
  slug,
  title,
}: {
  categories?: { id: string; name: string }[];
  children?: ReactNode;
  date?: string | Date | null;
  slug: string;
  title: string;
}) {
  return (
    <article className={ROW}>
      {date && (
        <DateComponent
          className="w-26 shrink-0 text-xs leading-[22px] font-medium tracking-wider text-(--c-gray-400) uppercase"
          date={date}
          month="short"
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="text-[1.0625rem] leading-[1.3] font-bold text-(--c-white)">
          <Link
            className="no-underline after:absolute after:-inset-x-1 after:inset-y-0 focus-visible:outline-none focus-visible:after:[outline:var(--focus-ring)]"
            href={`/changelog/${slug}`}
          >
            {title}
          </Link>
        </h3>
        {children && (
          <div className="line-clamp-2 text-[0.9375rem] leading-normal text-(--c-gray-300) [&_code]:font-mono [&_code]:text-[0.9em]">
            {children}
          </div>
        )}
        {categories.length > 0 && (
          <ul className="flex list-none flex-wrap items-center gap-2 p-0">
            {categories.map(({ id, name }) => (
              <li
                className="rounded-(--radius-pill) bg-(--c-paper) px-2.5 py-[3px] text-[11px] leading-[13px] font-medium tracking-wider text-(--c-ink) uppercase"
                key={id}
              >
                {name}
              </li>
            ))}
          </ul>
        )}
      </div>
      <ChevronDownIcon className="mt-1 hidden size-4 shrink-0 -rotate-90 text-(--c-gray-400) md:block" />
    </article>
  );
}

export function EntryRowSkeleton() {
  const bar = "animate-pulse rounded-(--radius-sm) bg-(--c-gray-600)";
  return (
    <div className={ROW}>
      <div className="w-26 shrink-0 py-1.5">
        <div className={`h-2.5 w-20 ${bar}`} />
      </div>
      <div className="flex flex-1 flex-col gap-3 py-1">
        <div className={`h-4 w-3/5 ${bar}`} />
        <div className={`h-3 w-full ${bar}`} />
        <div className={`h-3 w-4/5 ${bar}`} />
      </div>
    </div>
  );
}

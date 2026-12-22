"use client";

import { debounce, useQueryStates } from "nuqs";
import { Suspense, useTransition } from "react";
import { type FeedQuery, feedParsers } from "@/lib/changelog-feed";
import { Pagination } from "./pagination";
import { SearchField } from "./ui/search-field";
import { Select } from "./ui/select";

type FilterProps = { query: FeedQuery; months: string[] };

export function ChangelogFilters(props: FilterProps) {
  return (
    <Suspense fallback={<FilterFields {...props} />}>
      <QueryFilters {...props} />
    </Suspense>
  );
}

function QueryFilters(props: FilterProps) {
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useQueryStates(feedParsers, {
    shallow: false,
    startTransition,
  });
  return (
    <FilterFields
      {...props}
      query={query}
      isPending={isPending}
      onSearch={(search) => {
        void setQuery(
          { search, page: 1 },
          { limitUrlUpdates: search ? debounce(250) : undefined },
        );
      }}
      onMonth={(month) => {
        void setQuery({ month, page: 1 });
      }}
    />
  );
}

function FilterFields({
  query,
  months,
  isPending = false,
  onSearch = () => {},
  onMonth = () => {},
}: FilterProps & {
  isPending?: boolean;
  onSearch?: (value: string | null) => void;
  onMonth?: (value: string | null) => void;
}) {
  return (
    <search
      aria-busy={isPending}
      className="flex flex-col gap-3 sm:flex-row sm:gap-4"
    >
      <SearchField
        aria-label="Search the changelog"
        className="sm:w-80"
        onChange={(event) => onSearch(event.target.value || null)}
        onClear={() => onSearch(null)}
        placeholder="Search"
        value={query.search ?? ""}
      />
      {(months.length > 0 || query.month) && (
        <Select
          aria-label="Filter by month"
          className="sm:w-52"
          onChange={(event) => onMonth(event.target.value || null)}
          value={query.month ?? ""}
        >
          <option value="">All months</option>
          {/* A search can rule out the chosen month. Keep it in the list, so
              the control still shows what is filtering the feed. */}
          {query.month && !months.includes(query.month) && (
            <option value={query.month}>{query.month}</option>
          )}
          {months.map((month) => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </Select>
      )}
    </search>
  );
}

type PaginationProps = { query: FeedQuery; totalPages: number };

export function FeedPagination(props: PaginationProps) {
  return (
    <Suspense fallback={<PageLinks {...props} />}>
      <QueryPagination {...props} />
    </Suspense>
  );
}

function QueryPagination(props: PaginationProps) {
  const [, startTransition] = useTransition();
  const [query, setQuery] = useQueryStates(feedParsers, {
    shallow: false,
    startTransition,
  });
  return (
    <PageLinks
      {...props}
      query={{ ...query, page: props.query.page }}
      onPage={(page) => {
        void setQuery({ page }, { history: "push" });
      }}
    />
  );
}

function PageLinks({
  query,
  totalPages,
  onPage,
}: PaginationProps & { onPage?: (page: number) => void }) {
  return (
    <Pagination
      currentPage={query.page}
      totalPages={totalPages}
      search={query.search}
      selectedMonth={query.month}
      selectedCategoriesIds={query.categories}
      onPageNumberChange={onPage}
    />
  );
}

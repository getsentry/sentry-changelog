"use client";

import type { MouseEvent } from "react";
import { serializeFeedQuery } from "@/lib/changelog-feed";
import { ButtonLink } from "./ui/button";

export function Pagination({
  totalPages,
  currentPage,
  onPageNumberChange,
  selectedMonth,
  search,
  selectedCategoriesIds,
}: {
  totalPages: number;
  currentPage: number;
  selectedCategoriesIds: string[];
  selectedMonth: string | null;
  search: string | null;
  onPageNumberChange?: (pageNumber: number) => void;
}) {
  const pages: number[] = [];
  for (let page = 1; page <= totalPages; page++) {
    if (
      page === 1 ||
      page === totalPages ||
      Math.abs(page - currentPage) <= 2
    ) {
      pages.push(page);
    } else if (pages.at(-1) !== 0) {
      pages.push(0);
    }
  }

  const href = (page: number) =>
    `/changelog/${serializeFeedQuery({
      month: selectedMonth,
      categories: selectedCategoriesIds,
      search,
      page,
    })}`;
  const navigate = (event: MouseEvent<HTMLAnchorElement>, page: number) => {
    // Preserve normal open-in-new-tab and modifier-click behavior.
    if (
      !onPageNumberChange ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    onPageNumberChange(page);
  };
  return (
    <nav
      aria-label="Changelog pages"
      className="flex flex-wrap items-center justify-center gap-3"
    >
      <ol className="flex list-none flex-wrap items-center justify-center gap-2 p-0 sm:gap-3">
        {pages.map((page, index) => (
          <li key={page || `ellipsis-${pages[index - 1]}`}>
            {page === 0 ? (
              <span aria-hidden="true">…</span>
            ) : (
              <ButtonLink
                aria-current={page === currentPage ? "page" : undefined}
                aria-label={`Page ${page}`}
                href={href(page)}
                onClick={(event) => navigate(event, page)}
                variant={page === currentPage ? "secondary" : "outline"}
              >
                {page}
              </ButtonLink>
            )}
          </li>
        ))}
      </ol>
      {currentPage < totalPages && (
        <ButtonLink
          href={href(currentPage + 1)}
          onClick={(event) => navigate(event, currentPage + 1)}
          variant="outline"
        >
          Next page →
        </ButtonLink>
      )}
    </nav>
  );
}

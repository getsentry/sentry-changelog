import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { CloseIcon, SearchIcon } from "./icons";

/** The white field that search and select controls share, on a dark band. */
export const FIELD =
  "h-10 w-full rounded-(--radius-md) border-(length:--border-w) border-(--c-black) bg-(--c-white) font-sans text-base text-(--c-black) outline-4 outline-transparent focus-visible:outline-(--c-blurple) md:text-sm";

/**
 * Follows packages/site/src/components/molecules/search-field.astro in
 * getsentry/marketing-sites, at its compact 40px size.
 */
export function SearchField({
  className,
  onClear,
  value,
  ...props
}: ComponentProps<"input"> & { onClear: () => void }) {
  return (
    <div className={cn("relative", className)}>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-(--c-text)" />
      <input
        {...props}
        className={cn(
          FIELD,
          "appearance-none pr-11 pl-9.5 placeholder:text-(--c-gray-500) [&::-webkit-search-cancel-button]:hidden",
        )}
        type="search"
        value={value}
      />
      {value && (
        <button
          aria-label="Clear search"
          className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-(--radius-md) text-(--c-black) focus-visible:[outline:var(--focus-ring)]"
          onClick={(event) => {
            onClear();
            event.currentTarget.parentElement?.querySelector("input")?.focus();
          }}
          type="button"
        >
          <CloseIcon className="size-4" />
        </button>
      )}
    </div>
  );
}

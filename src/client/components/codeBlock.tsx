"use client";

import { type ComponentProps, useRef } from "react";
import { cn } from "@/lib/utils";
import { SURFACE } from "./ui/chip";
import { CheckIcon, CopyIcon } from "./ui/icons";
import { useCopy } from "./useCopy";

/**
 * An entry's code block, with a copy button. The look follows
 * apps/blog/src/components/mdx/CodeSnippet.astro in getsentry/marketing-sites.
 */
export function CodeBlock({ className, ...props }: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const { copied, copy } = useCopy();

  return (
    <div className={cn(SURFACE, "relative bg-(--c-text)")}>
      <pre
        {...props}
        className={cn(
          className,
          "overflow-x-auto py-3 pr-14 pl-4 font-mono text-[0.9375rem] leading-[1.55] text-(--code-text) [scrollbar-color:var(--code-muted)_transparent]",
        )}
        ref={ref}
      />
      <button
        aria-label="Copy code"
        className={cn(
          "absolute top-1.5 right-1.5 flex size-9 cursor-pointer items-center justify-center rounded-(--radius-md) bg-(--c-text) text-(--code-text) transition-colors duration-150 hover:bg-(--c-gray-600) focus-visible:[outline:var(--focus-ring)]",
          copied &&
            "rounded-full bg-(--c-green) text-(--c-black) hover:bg-(--c-green)",
        )}
        onClick={() => copy(ref.current?.textContent ?? "")}
        type="button"
      >
        {copied ? (
          <CheckIcon className="size-4.5" />
        ) : (
          <CopyIcon className="size-4.5" />
        )}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied && "Copied to clipboard"}
      </span>
    </div>
  );
}

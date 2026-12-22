"use client";

import { useEffect, useState } from "react";
import { markdownViewUrl } from "@/lib/markdown-urls";
import { cn } from "@/lib/utils";
import { CHIP } from "./ui/chip";
import { CheckIcon, ChevronDownIcon, CopyIcon } from "./ui/icons";
import { Menu, MenuContent, MenuItem, MenuLink, MenuTrigger } from "./ui/menu";
import { useCopy } from "./useCopy";

interface CopyPageMenuProps {
  /** The entry to copy. Without one, this copies the whole changelog. */
  entry?: { content: string; slug: string; title: string };
}

/** Copies the page as Markdown, with other ways to read it in a menu. */
export function CopyPageMenu({ entry }: CopyPageMenuProps) {
  const path = entry ? `/changelog/${entry.slug}` : "/changelog/";
  const [pageUrl, setPageUrl] = useState(`https://sentry.io${path}`);
  const [loading, setLoading] = useState(false);
  const { copied, copy } = useCopy();
  const markdownUrl = markdownViewUrl(entry?.slug);

  useEffect(() => {
    // The feed's prompt always names the public URL.
    if (entry) {
      setPageUrl(`${window.location.origin}${path}`);
    }
  }, [entry, path]);

  const aiPrompt = encodeURIComponent(
    entry
      ? `Ask questions about this Sentry changelog entry: ${pageUrl}`
      : `Ask questions about Sentry's changelog: ${pageUrl}`,
  );

  async function handleCopy() {
    if (entry) {
      await copy(`# ${entry.title}\n\nSource: ${pageUrl}\n\n${entry.content}`);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(markdownUrl);
      if (response.ok) {
        await copy(await response.text());
      }
    } catch {
      // The request failed. Nothing was copied, so the button keeps its label.
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex">
      <button
        className={cn(CHIP, "rounded-r-none border-r-0 focus-visible:z-10")}
        disabled={loading}
        onClick={handleCopy}
        type="button"
      >
        {copied ? (
          <CheckIcon className="size-3.5 text-(--c-green)" />
        ) : (
          <CopyIcon className="size-3.5" />
        )}
        <span aria-live="polite">{copied ? "Copied" : "Copy page"}</span>
      </button>
      <Menu modal={false}>
        <MenuTrigger
          aria-label="More ways to read this page"
          className={cn(
            CHIP,
            "group rounded-l-none border-l pr-2 pl-1.5 focus-visible:z-10",
          )}
        >
          <ChevronDownIcon className="size-3.5 transition-transform duration-200 group-aria-expanded:rotate-180" />
        </MenuTrigger>
        <MenuContent className="w-72">
          <MenuLink
            description="View this page as plain text"
            href={markdownUrl}
          >
            View as Markdown
          </MenuLink>
          <MenuLink
            description="Ask ChatGPT questions about this page"
            href={`https://chatgpt.com/?q=${aiPrompt}`}
          >
            Open in ChatGPT
          </MenuLink>
          <MenuLink
            description="Ask Claude questions about this page"
            href={`https://claude.ai/new?q=${aiPrompt}`}
          >
            Open in Claude
          </MenuLink>
          <MenuItem description="As Markdown for LLMs" onClick={handleCopy}>
            Copy page
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}

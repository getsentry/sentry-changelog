"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CHIP } from "./ui/chip";
import { CheckIcon, ShareIcon } from "./ui/icons";
import { Menu, MenuContent, MenuItem, MenuLink, MenuTrigger } from "./ui/menu";
import { useCopy } from "./useCopy";

export function ShareMenu({ slug, title }: { slug: string; title: string }) {
  const [url, setUrl] = useState(`https://sentry.io/changelog/${slug}`);
  const { copied, copy } = useCopy();

  useEffect(() => {
    setUrl(`${window.location.origin}/changelog/${slug}`);
  }, [slug]);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <Menu modal={false}>
      <MenuTrigger className={cn(CHIP)}>
        {copied ? (
          <CheckIcon className="size-3.5 text-(--c-green)" />
        ) : (
          <ShareIcon className="size-3.5" />
        )}
        <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
      </MenuTrigger>
      <MenuContent className="w-56">
        <MenuLink
          href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        >
          Share on X
        </MenuLink>
        <MenuLink
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        >
          Share on LinkedIn
        </MenuLink>
        <MenuLink
          href={`https://news.ycombinator.com/submitlink?u=${encodedUrl}&t=${encodedTitle}`}
        >
          Share on Hacker News
        </MenuLink>
        <MenuItem onClick={() => copy(url)}>Copy link</MenuItem>
      </MenuContent>
    </Menu>
  );
}

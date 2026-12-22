"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SURFACE } from "./chip";

// The white menu card under a pill, from
// apps/blog/src/components/blog/BylineMenu.astro in getsentry/marketing-sites.

export const Menu = MenuPrimitive.Root;
export const MenuTrigger = MenuPrimitive.Trigger;

export function MenuContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        align="end"
        className="z-40"
        collisionPadding={16}
        sideOffset={8}
      >
        <MenuPrimitive.Popup
          className={cn(
            SURFACE,
            "max-w-[calc(100vw-2rem)] bg-(--c-white) p-2 font-sans text-(--c-black) outline-none",
            className,
          )}
        >
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

const ITEM =
  "group/item flex w-full cursor-pointer flex-col rounded-(--radius-md) px-3 py-2 text-left text-base leading-snug font-medium text-(--c-black) no-underline outline-none data-highlighted:bg-(--c-gray-100) data-highlighted:text-(--c-blurple)";

function ItemBody({
  children,
  description,
}: {
  children: ReactNode;
  description?: string;
}) {
  return (
    <>
      {children}
      {description && (
        <span className="text-sm font-normal text-(--c-gray-600)">
          {description}
        </span>
      )}
    </>
  );
}

export function MenuItem({
  children,
  description,
  ...props
}: ComponentProps<typeof MenuPrimitive.Item> & { description?: string }) {
  return (
    <MenuPrimitive.Item {...props} className={ITEM}>
      <ItemBody description={description}>{children}</ItemBody>
    </MenuPrimitive.Item>
  );
}

/** A menu link to another site, in a new tab. */
export function MenuLink({
  children,
  description,
  href,
}: {
  children: ReactNode;
  description?: string;
  href: string;
}) {
  return (
    <MenuPrimitive.LinkItem
      className={ITEM}
      closeOnClick
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <ItemBody description={description}>{children}</ItemBody>
    </MenuPrimitive.LinkItem>
  );
}

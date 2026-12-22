"use client";

import {
  type AnchorHTMLAttributes,
  createContext,
  useContext,
  useMemo,
} from "react";
import {
  decorateHref,
  type MarketingParams,
} from "@/lib/navigation/link-params";
import { isOffSiteHref } from "@/lib/navigation/off-site-link";

interface NavPage {
  params: MarketingParams;
  /** Path of the page being viewed. Unknown until the nav has mounted. */
  pathname?: string;
}

export const NavPageContext = createContext<NavPage>({ params: new Map() });

const TRAILING_SLASHES = /\/+$/;
const pagePath = (path: string) => path.replace(TRAILING_SLASHES, "") || "/";

/** The menu lists pages by their sentry.io URL, wherever this app is served. */
function isCurrentPage(href: string, pathname: string | undefined): boolean {
  if (!pathname) {
    return false;
  }
  const url = new URL(href);
  return (
    url.hostname === "sentry.io" &&
    pagePath(url.pathname) === pagePath(pathname)
  );
}

/** Classes that Plausible's tagged-events script reads when a link is clicked. */
function eventClasses(eventName: string, pathname: string | undefined): string {
  const name = `plausible-event-name=${eventName.replaceAll(" ", "+")}`;
  return pathname
    ? `${name} plausible-event-currentUrl=${window.location.origin}${pathname}`
    : name;
}

interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName?: string;
  /** Opens in a new tab. Defaults to whether the link leaves sentry.io. */
  external?: boolean;
  href: string;
}

export function NavLink({
  "aria-label": ariaLabel,
  children,
  className,
  eventName,
  href,
  external = isOffSiteHref(href),
  ...props
}: NavLinkProps) {
  const { params, pathname } = useContext(NavPageContext);
  const decorated = useMemo(() => decorateHref(href, params), [href, params]);
  const newTab = " (opens in a new tab)";

  return (
    <a
      {...props}
      aria-current={isCurrentPage(href, pathname) ? "page" : undefined}
      aria-label={ariaLabel && external ? ariaLabel + newTab : ariaLabel}
      className={[className, eventName && eventClasses(eventName, pathname)]
        .filter(Boolean)
        .join(" ")}
      href={decorated}
      {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
    >
      {children}
      {external && !ariaLabel && <span className="sr-only">{newTab}</span>}
    </a>
  );
}

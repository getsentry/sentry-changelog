/** One item in header.json, as the CMS exported it. */
export interface NavigationItem {
  ariaLabel?: string;
  class?: string;
  className?: string;
  columnsCollection?: { items: NavigationItem[] };
  cta?: string;
  /** Shown instead of a `cta` that uses a `{token}` this app has no value for. */
  ctaFallback?: string;
  destination?: string;
  featuredContent?: {
    cta?: string;
    description?: string;
    link?: string;
    title?: string;
  };
  icon?: { url: string };
  label?: string;
  layout?: string;
  menuItemsCollection?: { items: NavigationItem[] };
  target?: string[];
  url?: string;
}

export interface MenuLink {
  ariaLabel?: string;
  /** A rule above the link sets it apart from the list. */
  divided: boolean;
  external: boolean;
  href: string;
  /** Basename of the CMS icon, e.g. "github" for `/nav-icons/github.png`. */
  icon?: string;
  isNew: boolean;
  label: string;
  nested: boolean;
}

export interface MenuGroup {
  heading?: string;
  links: MenuLink[];
}

export interface MenuColumn {
  divided: boolean;
  groups: MenuGroup[];
}

export interface MenuFeature {
  cta?: string;
  description?: string;
  href: string;
  title: string;
}

export interface MenuEntry {
  columns?: MenuColumn[];
  /** Plausible click goal, e.g. "Nav Click Docs". */
  eventName?: string;
  feature?: MenuFeature;
  /** Omitted when the label only opens a panel. */
  href?: string;
  label: string;
}

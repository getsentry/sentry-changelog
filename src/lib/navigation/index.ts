// header.json is a copy of packages/site/src/navigation/header.json in
// getsentry/marketing-sites, and this file follows its
// packages/site/src/lib/navigation-menu.ts. When the sentry.io menu changes,
// copy the JSON over again.
import headerData from "./header.json";
import { isOffSiteHref } from "./off-site-link";
import type {
  MenuColumn,
  MenuEntry,
  MenuFeature,
  MenuGroup,
  MenuLink,
  NavigationItem,
} from "./types";

const signIn: MenuEntry = {
  eventName: "Nav Click SignIn",
  href: "https://sentry.io/auth/login/",
  label: "Sign in",
};

const ICON_BASENAME = /([^/]+)\.\w+$/;
const TAGGED_EVENT = /(?:^|\s)plausible-event-name=(\S+)/;

/**
 * sentry.io fills tokens such as `{integrationCount}` from its own catalog.
 * The changelog has no such numbers, so text with a token is dropped.
 */
const TOKEN = /\{\w+\}/;
const withoutTokens = (text: string | undefined): string | undefined =>
  text && !TOKEN.test(text) ? text : undefined;

function toLink(item: NavigationItem): MenuLink {
  const classes = item.class?.split(" ") ?? [];
  const href = item.destination ?? item.url ?? "#";
  return {
    ariaLabel: withoutTokens(item.ariaLabel),
    divided: classes.includes("divided"),
    external: isOffSiteHref(href) || (item.target?.includes("_blank") ?? false),
    href,
    icon: item.icon?.url.match(ICON_BASENAME)?.[1],
    isNew: classes.includes("new"),
    label: withoutTokens(item.cta ?? item.label) ?? item.ctaFallback ?? "",
    nested: classes.includes("nested"),
  };
}

/**
 * Direct links in a column collect under the column's own label; each
 * submenu becomes its own group under the submenu label.
 */
function toColumn(column: NavigationItem): MenuColumn {
  const groups: MenuGroup[] = [];
  let loose: MenuGroup | undefined;

  for (const item of column.menuItemsCollection?.items ?? []) {
    if (item.layout === "Submenu" && item.menuItemsCollection) {
      loose = undefined;
      groups.push({
        heading: item.label,
        links: item.menuItemsCollection.items.map(toLink),
      });
      continue;
    }
    if (!loose) {
      loose = { heading: column.label, links: [] };
      groups.push(loose);
    }
    loose.links.push(toLink(item));
  }

  return { divided: column.className === "bg-gray", groups };
}

function toFeature(item: NavigationItem): MenuFeature | undefined {
  const feature = item.featuredContent;
  if (!(feature?.title && feature.link)) {
    return undefined;
  }
  return {
    cta: feature.cta,
    description: feature.description,
    href: feature.link,
    title: feature.title,
  };
}

function toColumns(item: NavigationItem): MenuColumn[] | undefined {
  if (item.columnsCollection) {
    return item.columnsCollection.items.map(toColumn);
  }
  // A flat menu is a single unlabeled column; its own label is the trigger.
  if (item.menuItemsCollection) {
    return [toColumn({ ...item, label: undefined })];
  }
  return undefined;
}

function toEntry(item: NavigationItem): MenuEntry {
  const event = (item.className ?? item.class)?.match(TAGGED_EVENT)?.[1];
  const href = item.destination ?? item.url;
  return {
    columns: toColumns(item),
    eventName: event?.replaceAll("+", " "),
    feature: toFeature(item),
    href: href && href !== "#" ? href : undefined,
    label: item.cta ?? item.label ?? "",
  };
}

const menuEntries: MenuEntry[] = [
  ...(headerData as { menuItems: NavigationItem[] }).menuItems.map(toEntry),
  signIn,
];

/** The site header's menu: the entries in header.json, then Sign in. */
export function getHeaderMenuEntries(): MenuEntry[] {
  return menuEntries;
}

/** Lists longer than this wrap into a second column. */
const MENU_COLUMN_MAX_ROWS = 11;

export const menuRowsFor = (count: number): number =>
  count > MENU_COLUMN_MAX_ROWS ? Math.ceil(count / 2) : count;

export const menuWrapsLinks = (entry: MenuEntry): boolean =>
  !!entry.columns?.some((column) =>
    column.groups.some((group) => group.links.length > MENU_COLUMN_MAX_ROWS),
  );

// The footer JSON files are copies of the ones in
// packages/site/src/navigation/ in getsentry/marketing-sites. When the
// sentry.io footer changes, copy them over again.
import footerData from "./footer.json";
import legalData from "./footer-legal.json";
import socialData from "./footer-social.json";

export interface FooterLink {
  href: string;
  label: string;
}

export interface FooterMenu {
  columns: { links: FooterLink[]; title: string }[];
  legal: FooterLink[];
  social: FooterLink[];
}

const toLink = (item: {
  cta?: string;
  destination: string;
  label: string;
}): FooterLink => ({
  href: item.destination,
  label: item.cta ?? item.label,
});

const footerMenu: FooterMenu = {
  columns: footerData.menuItems.map((column) => ({
    links: column.menuItemsCollection.items.map(toLink),
    title: column.label,
  })),
  legal: legalData.menuItems.map(toLink),
  social: socialData.menuItems.map(({ destination, icon }) => ({
    href: destination,
    // "github" is lowercase in the source data.
    label: icon.description === "github" ? "GitHub" : icon.description,
  })),
};

export function getFooterMenu(): FooterMenu {
  return footerMenu;
}

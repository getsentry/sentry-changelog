import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import { Fragment, type ReactNode } from "react";
import { SiteFooter } from "@/client/components/siteFooter/SiteFooter";
import { SiteNav } from "@/client/components/siteNav/SiteNav";
import { getHeaderMenuEntries } from "@/lib/navigation";
import { getFooterMenu } from "@/lib/navigation/footer";

export const metadata: Metadata = {
  title: { template: "%s | Sentry Changelog", default: "Changelog" },
  openGraph: {
    siteName: "Sentry",
    images: "/img/hero.png",
  },
};

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function ChangelogLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Fragment>
      <link
        href="https://sentry.io/changelog/feed.xml"
        rel="alternate"
        title="Sentry Changelog"
        type="application/rss+xml"
      />
      <NextTopLoader color="#ff4bc1" showSpinner={false} />
      <div className="flex min-h-screen flex-col pt-(--header-height)">
        <SiteNav entries={getHeaderMenuEntries()} />
        {/* A full screen tall, so entries that stream in don't push a visible
            footer down. */}
        <main
          className="min-h-[calc(100svh-var(--header-height))] flex-1 outline-none"
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
        <SiteFooter menu={getFooterMenu()} year={await getCopyrightYear()} />
      </div>
    </Fragment>
  );
}

import "../prism-sentry.css";

import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import { Fragment, type ReactNode } from "react";
import { SiteNav } from "@/client/components/siteNav/SiteNav";
import { getHeaderMenuEntries } from "@/lib/navigation";

export const metadata: Metadata = {
  title: { template: "%s | Sentry Changelog", default: "Changelog" },
  openGraph: {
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
      <NextTopLoader color="#fd44b0" showSpinner={false} />
      <div className="font-sans bg-darkPurple min-h-screen flex flex-col pt-[var(--header-height)]">
        <SiteNav entries={getHeaderMenuEntries()} />
        <div className="flex-1 outline-none" id="main-content" tabIndex={-1}>
          {children}
        </div>
        <footer className="border-t border-white/10 bg-darkPurple py-6">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-xs text-white/40 text-center">
            © {await getCopyrightYear()} Sentry. All rights reserved.
          </div>
        </footer>
      </div>
    </Fragment>
  );
}

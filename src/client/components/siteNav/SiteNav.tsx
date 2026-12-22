"use client";

import "./siteNav.css";

import localFont from "next/font/local";
import { usePathname } from "next/navigation";
import {
  type MouseEvent,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  decorateHref,
  getMarketingParams,
  type MarketingParams,
} from "@/lib/navigation/link-params";
import type { MenuEntry } from "@/lib/navigation/types";
import { DropdownMenu } from "./DropdownMenu";
import { ChevronDown, SentryLogo } from "./icons";
import { NavButton } from "./NavButton";
import { NavLink, NavPageContext } from "./NavLink";
import { trackNavEvent } from "./track";
import { useHeaderFold } from "./useHeaderFold";
import { useMobileSheet } from "./useMobileSheet";

// The site's own Rubik files stop at weight 500, and the nav needs 700.
const rubik = localFont({
  src: "./rubik-latin-variable.woff2",
  variable: "--font-site-nav",
  weight: "300 900",
});

const NO_PARAMS: MarketingParams = new Map();
const WELCOME_HREF = "https://sentry.io/welcome/";
const BRANDING_HREF = "https://sentry.io/branding/";
const DEMO_HREF = "https://sentry.io/demo/";
const SIGNUP_HREF = "https://sentry.io/signup/";

/** Reads the path inside its own Suspense boundary, so the nav prerenders. */
function PathnameSync({ onChange }: { onChange: (pathname: string) => void }) {
  const pathname = usePathname();
  useEffect(() => onChange(pathname), [onChange, pathname]);
  return null;
}

export function SiteNav({ entries }: { entries: MenuEntry[] }) {
  const headerRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const logoPointer = useRef("");
  const [pathname, setPathname] = useState<string>();
  // Read once. Client-side navigations drop the query string, and the nav
  // stays mounted across them, so links keep the landing page's params.
  const [params, setParams] = useState(NO_PARAMS);

  useEffect(() => {
    setParams(getMarketingParams(window.location.href, document.referrer));
  }, []);

  useHeaderFold(headerRef);
  useMobileSheet(headerRef, backdropRef);

  const page = useMemo(() => ({ params, pathname }), [params, pathname]);

  // A mouse right-click on the logo opens the branding page. Touch
  // long-press, the keyboard Menu key and Shift+right-click keep the browser's
  // own menu.
  function handleLogoContextMenu(event: MouseEvent) {
    const isMouse = logoPointer.current === "mouse";
    logoPointer.current = "";
    if (!isMouse || event.shiftKey) {
      return;
    }
    event.preventDefault();
    trackNavEvent("main nav logo right-click");
    window.location.href = decorateHref(BRANDING_HREF, params);
  }

  return (
    <NavPageContext value={page}>
      <Suspense fallback={null}>
        <PathnameSync onChange={setPathname} />
      </Suspense>
      <a className={`${rubik.variable} site-nav-skip`} href="#main-content">
        Skip to content
        <ChevronDown />
      </a>
      {/* Catches taps on the page while the mobile sheet is open. */}
      <div
        aria-hidden="true"
        className="site-nav-backdrop"
        hidden
        ref={backdropRef}
      />
      <header className={`${rubik.variable} site-nav`} ref={headerRef}>
        <div className="site-nav-bar">
          <NavLink
            aria-label="Sentry home"
            className="site-nav-logo"
            href={WELCOME_HREF}
            onContextMenu={handleLogoContextMenu}
            onKeyDown={() => {
              logoPointer.current = "";
            }}
            onPointerDown={(event) => {
              logoPointer.current = event.pointerType;
            }}
          >
            <SentryLogo />
          </NavLink>

          <div className="site-nav-mobile-actions">
            <NavButton
              className="site-nav-cta--resting"
              eventName="Nav Click SignUp"
              href={SIGNUP_HREF}
            >
              Get started
            </NavButton>
            <button
              aria-controls="primary-navigation"
              aria-expanded="false"
              aria-label="Open menu"
              className="site-nav-toggle"
              data-menu-toggle
              type="button"
            >
              <span className="site-nav-bars">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>

          {/* useMobileSheet owns data-open and data-animate after mount. */}
          <nav
            aria-label="Primary"
            className="site-nav-primary"
            data-open="false"
            id="primary-navigation"
          >
            <div className="site-nav-sheet">
              <div className="site-nav-scroll">
                <DropdownMenu entries={entries} />
                <div className="site-nav-actions">
                  <NavLink
                    className="site-nav-sheet-demo"
                    eventName="Nav Click Demo"
                    href={DEMO_HREF}
                  >
                    Talk to a human
                  </NavLink>
                  <NavButton
                    eventName="Nav Click Demo"
                    href={DEMO_HREF}
                    variant="silent"
                  >
                    Talk to a human
                  </NavButton>
                  <NavButton eventName="Nav Click SignUp" href={SIGNUP_HREF}>
                    Get started
                  </NavButton>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </NavPageContext>
  );
}

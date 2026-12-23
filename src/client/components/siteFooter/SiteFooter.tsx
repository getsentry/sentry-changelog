"use client";

import "./siteFooter.css";

import { useMemo } from "react";
import type { FooterMenu } from "@/lib/navigation/footer";
import { NavLink, NavPageContext } from "../siteNav/NavLink";
import { useMarketingParams } from "../siteNav/useMarketingParams";
import openSourcePledge from "./open-source-pledge-member.svg";
import { Rufus } from "./Rufus";
import { SOCIAL_ICONS } from "./socialIcons";

/**
 * The sentry.io footer. Follows
 * packages/site/src/components/organisms/Footer.astro in
 * getsentry/marketing-sites, without its live status dot: the changelog's
 * Content Security Policy does not allow requests to status.sentry.io.
 */
export function SiteFooter({ menu, year }: { menu: FooterMenu; year: number }) {
  const params = useMarketingParams();
  const page = useMemo(() => ({ params }), [params]);

  return (
    <NavPageContext value={page}>
      <footer className="site-footer">
        <div className="site-footer__main">
          <div className="site-footer__container">
            <nav aria-label="Footer" className="site-footer__cols">
              {menu.columns.map(({ links, title }) => (
                <div key={title}>
                  <h2 className="site-footer__col-title">{title}</h2>
                  <ul className="site-footer__col-list">
                    {links.map(({ href, label }) => (
                      <li key={href}>
                        {/* The hover area reaches halfway to its neighbors. */}
                        <NavLink
                          className="site-footer__link relative after:absolute after:inset-x-0 after:-inset-y-2.5"
                          href={href}
                        >
                          {label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="site-footer__bottom">
              <Rufus />
              <div className="site-footer__bottom-center">
                <div className="site-footer__center-links">
                  <ul className="site-footer__legal">
                    {menu.legal.map(({ href, label }) => (
                      <li key={href}>
                        <NavLink
                          className="site-footer__legal-link"
                          href={href}
                        >
                          {label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                  <ul className="site-footer__socials">
                    {menu.social.map(({ href, label }) => (
                      <li key={href}>
                        <NavLink
                          aria-label={label}
                          className="site-footer__social relative after:absolute after:-inset-x-[0.55rem] after:-inset-y-2"
                          href={href}
                        >
                          <svg
                            aria-hidden="true"
                            fill="currentColor"
                            height="20"
                            viewBox={
                              SOCIAL_ICONS[label]?.viewBox ?? "0 0 24 24"
                            }
                            width="20"
                          >
                            <path d={SOCIAL_ICONS[label]?.path} />
                          </svg>
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="site-footer__copyright">
                  © {year} · Sentry is a registered trademark of Functional
                  Software, Inc.
                </p>
              </div>
              <NavLink
                aria-label="Open Source Pledge member"
                className="site-footer__pledge"
                href="https://osspledge.com"
              >
                {/* biome-ignore lint/performance/noImgElement: next/image does not optimize SVGs */}
                <img
                  alt="Open Source Pledge member"
                  className="site-footer__pledge-logo"
                  height={320}
                  loading="lazy"
                  src={openSourcePledge.src}
                  width={663}
                />
              </NavLink>
            </div>
          </div>
        </div>
      </footer>
    </NavPageContext>
  );
}

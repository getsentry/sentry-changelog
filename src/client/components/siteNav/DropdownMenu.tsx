"use client";

import { useRef } from "react";
import { menuWrapsLinks } from "@/lib/navigation";
import type { MenuEntry } from "@/lib/navigation/types";
import { DropdownColumns } from "./DropdownColumns";
import { ChevronDown } from "./icons";
import { NavLink } from "./NavLink";
import { Tab } from "./Tab";
import { useDropdown } from "./useDropdown";

/**
 * Triggers stay put as the hover targets, and one shared surface (panel and
 * tab) slides underneath them. Each panel's content lives in its trigger's
 * <li>, so tab order runs trigger, its links, next trigger.
 *
 * useDropdown owns data-open, data-state and aria-expanded after mount. Keep
 * the values here constant so React never writes over them.
 */
export function DropdownMenu({ entries }: { entries: MenuEntry[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useDropdown(rootRef);

  return (
    <div
      className="site-nav-dropdown"
      data-dropdown-menu
      data-open="false"
      ref={rootRef}
    >
      <ul className="site-nav-items">
        {entries.map((entry, index) => {
          if (!entry.columns?.length) {
            return (
              <li data-dropdown-item key={entry.label}>
                {entry.href && (
                  <NavLink
                    className="site-nav-trigger"
                    eventName={entry.eventName}
                    href={entry.href}
                  >
                    {entry.label}
                  </NavLink>
                )}
              </li>
            );
          }
          const contentId = `site-nav-panel-${index}`;
          return (
            <li
              data-dropdown-item
              data-panel
              data-state="after"
              key={entry.label}
            >
              <button
                aria-controls={contentId}
                aria-expanded="false"
                className="site-nav-trigger"
                data-nav-event={entry.eventName}
                type="button"
              >
                <span className="site-nav-trigger-label">{entry.label}</span>
                <ChevronDown />
              </button>
              <details
                className="site-nav-section"
                data-nav-event={entry.eventName}
                name="site-nav-section"
              >
                <summary>
                  <span>{entry.label}</span>
                  <ChevronDown />
                </summary>
                <div className="site-nav-section-body">
                  <DropdownColumns entry={entry} stacked />
                </div>
              </details>
              <div className="site-nav-content" id={contentId}>
                <div
                  className="site-nav-slide"
                  data-dropdown-body
                  data-feature={entry.feature ? true : undefined}
                  data-wraps={menuWrapsLinks(entry) || undefined}
                >
                  <DropdownColumns entry={entry} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div aria-hidden="true" className="site-nav-surface">
        <div className="site-nav-panel" />
        {/* The tab's hard shadow is a black copy, cut off inside the panel's
            top border. */}
        <div className="site-nav-tab-shadow-clip">
          <Tab className="site-nav-tab--shadow" />
        </div>
        <Tab className="site-nav-tab--front" />
      </div>
    </div>
  );
}

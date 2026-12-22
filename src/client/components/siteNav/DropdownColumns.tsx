import { menuRowsFor } from "@/lib/navigation";
import type { MenuColumn, MenuEntry, MenuLink } from "@/lib/navigation/types";
import { linkIcons } from "./icons";
import { NavLink } from "./NavLink";

/**
 * Phones keep the desktop columns: undivided neighbors share a row. A divided
 * column (Integrations) starts its own row under a rule.
 */
function toRows(columns: MenuColumn[], stacked: boolean): MenuColumn[][] {
  const rows: MenuColumn[][] = [];
  for (const column of columns) {
    const last = rows.at(-1);
    if (stacked && last && !column.divided && !last[0]?.divided) {
      last.push(column);
    } else {
      rows.push([column]);
    }
  }
  return rows;
}

function ColumnLink({ link }: { link: MenuLink }) {
  const Icon = link.icon ? linkIcons[link.icon] : undefined;
  return (
    <li data-divided={link.divided || undefined}>
      <NavLink
        aria-label={link.ariaLabel}
        className="site-nav-link"
        data-nested={link.nested || undefined}
        external={link.external}
        href={link.href}
      >
        {Icon && <Icon className="site-nav-link-icon" />}
        <span className="site-nav-link-label">{link.label}</span>
        {link.isNew && <span className="site-nav-new">New</span>}
      </NavLink>
    </li>
  );
}

interface DropdownColumnsProps {
  entry: MenuEntry;
  /** The mobile sheet's layout. */
  stacked?: boolean;
}

export function DropdownColumns({
  entry,
  stacked = false,
}: DropdownColumnsProps) {
  const columns = entry.columns ?? [];
  const hasHeadings = columns.some((column) =>
    column.groups.some((group) => group.heading),
  );
  // The mobile sheet leaves out the demo card, as sentry.io does.
  const feature = stacked ? undefined : entry.feature;

  return (
    <div className="site-nav-columns" data-stacked={stacked || undefined}>
      {toRows(columns, stacked).map((row) => {
        const alone = row.length === 1;
        // Beside columns with headings, a group without one starts level with
        // their first link instead of with the heading.
        const alignUnheaded = hasHeadings && !(stacked && alone);
        return (
          <div
            className="site-nav-row"
            data-shared={(stacked && !alone) || undefined}
            key={row[0]?.groups[0]?.links[0]?.href}
          >
            {row.map((column) => (
              <div
                className="site-nav-column"
                data-divided={column.divided || undefined}
                key={column.groups[0]?.links[0]?.href}
              >
                {column.groups.map((group) => {
                  const count = group.links.length;
                  // A phone column with the row to itself splits a long list
                  // in two so it stays one short scroll.
                  const split = stacked && alone && count > 3;
                  const rowCount = split
                    ? Math.ceil(count / 2)
                    : menuRowsFor(count);
                  return (
                    <div
                      className="site-nav-group"
                      data-unheaded={
                        (alignUnheaded && !group.heading) || undefined
                      }
                      key={group.links[0]?.href}
                    >
                      {group.heading && (
                        <p className="site-nav-heading">{group.heading}</p>
                      )}
                      <ul
                        data-split={(stacked && rowCount < count) || undefined}
                        style={{
                          gridTemplateRows: `repeat(${rowCount}, auto)`,
                        }}
                      >
                        {group.links.map((link) => (
                          <ColumnLink key={link.href} link={link} />
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        );
      })}
      {feature && (
        <NavLink className="site-nav-feature" href={feature.href}>
          <span className="site-nav-feature-face">
            <span className="site-nav-feature-title">{feature.title}</span>
            {feature.description && (
              <span className="site-nav-feature-text">
                {feature.description}
              </span>
            )}
            {feature.cta && (
              <span className="site-nav-feature-cta">{feature.cta} →</span>
            )}
          </span>
        </NavLink>
      )}
    </div>
  );
}

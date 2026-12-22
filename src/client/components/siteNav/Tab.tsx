/**
 * A top-rounded tab whose bottom corners flare out into the panel below with
 * inverse ("scoop") radii. Custom properties in siteNav.css drive the shape.
 */
export function Tab({ className }: { className: string }) {
  return (
    <div className={`site-nav-tab ${className}`}>
      <span className="site-nav-scoop" data-side="left" />
      <span className="site-nav-scoop" data-side="right" />
    </div>
  );
}

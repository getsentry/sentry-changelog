type Plausible = ((
  event: string,
  options: { props: Record<string, string> },
) => void) & { q?: unknown[] };

/**
 * Sends a nav goal from script, for clicks that a `plausible-event-name=`
 * class can't qualify, such as a toggle that only counts when it opens. The
 * payload matches the one a tagged link sends.
 */
export function trackNavEvent(name: string | undefined) {
  const { plausible } = window as Window & { plausible?: Plausible };
  if (name) {
    const { origin, pathname } = window.location;
    plausible?.(name, { props: { currentUrl: origin + pathname } });
  }
}

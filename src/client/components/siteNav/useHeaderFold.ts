import { type RefObject, useEffect } from "react";
import { headerClipHeld, holdHeaderClip } from "./headerClip";

const REVEAL_MS = 200;
/** The fold line's thickness, and how far the page scrolls before it shows. */
const FOLD_LINE = 2;
const LINE_AFTER = 30;
/** --header-height in siteNav.css changes when this flips. */
const HEADER_STEP = "(min-width: 96rem)";

function longestTransitionMs(el: Element | null): number {
  if (!el) {
    return 0;
  }
  const { transitionDelay, transitionDuration } = getComputedStyle(el);
  const delays = transitionDelay.split(",").map(Number.parseFloat);
  // Computed times are always in seconds.
  return Math.max(
    ...transitionDuration
      .split(",")
      .map(
        (duration, index) =>
          (Number.parseFloat(duration) + (delays[index] ?? 0)) * 1000,
      ),
  );
}

/**
 * Folds the bar away as the page scrolls down and back as it scrolls up, by
 * clipping it from the bottom. Sticky elements marked `data-reads-fold` get
 * `--fold`, the height still showing. Follows GlobalNav.astro in
 * getsentry/marketing-sites.
 */
function setupFold(header: HTMLElement, signal: AbortSignal) {
  const sheet = header.querySelector<HTMLElement>("#primary-navigation");
  const dropdown = header.querySelector<HTMLElement>("[data-dropdown-menu]");
  const surface = header.querySelector<HTMLElement>(".site-nav-surface");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  let height = header.offsetHeight;
  let clip = Math.min(Math.max(0, scrollY), height);
  let lastScrollY = scrollY;
  let lastWidth = innerWidth;
  let revealFrame = 0;
  let restoreTimer = 0;
  // Where scrolling under a menu leaves the bar once the menu has closed.
  let pendingClip: number | null = null;
  let sheetWasOpen = false;
  let dropdownWasOpen = false;

  const sheetOpen = () => sheet?.dataset.open === "true";
  const dropdownOpen = () => dropdown?.dataset.open === "true";
  const clamp = (value: number) => Math.max(0, Math.min(height, value));

  const apply = () => {
    if (clip <= 0) {
      // Unclipped below, so menus can hang under the bar.
      header.style.clipPath = "inset(0 0 -200vh 0)";
    } else if (revealFrame) {
      // A menu already hangs under the bar while it slides down. Cut out only
      // the strip between the fold and the bar's bottom edge.
      const edge = `${height - clip + FOLD_LINE}px`;
      header.style.clipPath = `polygon(0 0, 100% 0, 100% ${edge}, 0 ${edge}, 0 100%, 100% 100%, 100% 300vh, 0 300vh, 0 0)`;
    } else {
      header.style.clipPath = `inset(0 0 ${clip - FOLD_LINE}px 0)`;
    }
    const fold = `${height - clip}px`;
    // The ::after line inherits this position.
    header.style.backgroundPosition = `0 ${fold}`;
    header.toggleAttribute("data-lined", scrollY > LINE_AFTER);
    // Looked up each time: the feed streams in and remounts on navigation.
    for (const reader of document.querySelectorAll<HTMLElement>(
      "[data-reads-fold]",
    )) {
      reader.style.setProperty("--fold", fold);
    }
  };

  const stopReveal = () => {
    cancelAnimationFrame(revealFrame);
    revealFrame = 0;
  };

  /** Slides a part-hidden bar the rest of the way down. */
  const reveal = () => {
    if (clip <= 0 || revealFrame) {
      return;
    }
    if (reducedMotion.matches) {
      clip = 0;
      apply();
      return;
    }
    const from = clip;
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / REVEAL_MS, 1);
      clip = Math.min(from * (1 - progress) ** 3, Math.max(0, scrollY));
      revealFrame = progress < 1 ? requestAnimationFrame(step) : 0;
      apply();
    };
    revealFrame = requestAnimationFrame(step);
  };

  const restore = () => {
    restoreTimer = 0;
    if (sheetOpen() || dropdownOpen() || pendingClip === null) {
      return;
    }
    stopReveal();
    clip = pendingClip;
    pendingClip = null;
    apply();
  };

  const onMenu = () => {
    const sheetNow = sheetOpen();
    const dropdownNow = dropdownOpen();
    if (sheetNow || dropdownNow) {
      clearTimeout(restoreTimer);
      restoreTimer = 0;
      reveal();
    } else if (sheetWasOpen || dropdownWasOpen) {
      // Folding the bar at once would cut the menu off mid-close.
      clearTimeout(restoreTimer);
      restoreTimer = window.setTimeout(
        restore,
        Math.max(
          sheetWasOpen ? longestTransitionMs(sheet) : 0,
          dropdownWasOpen ? longestTransitionMs(surface) : 0,
        ),
      );
    }
    sheetWasOpen = sheetNow;
    dropdownWasOpen = dropdownNow;
    apply();
  };

  const onScroll = () => {
    // Overscroll bounces past both ends and must not count as scrolling.
    const max = document.documentElement.scrollHeight - innerHeight;
    const y = Math.max(0, Math.min(scrollY, max));
    const dy = y - lastScrollY;
    lastScrollY = y;
    // The bar can't hide more than the page has scrolled.
    clip = Math.min(clip, y);
    if (pendingClip !== null) {
      pendingClip = Math.min(pendingClip, y);
    }
    if (headerClipHeld() || sheetOpen()) {
      apply();
      return;
    }
    if (dropdownOpen() || dropdownWasOpen || restoreTimer) {
      pendingClip = clamp((pendingClip ?? (revealFrame ? 0 : clip)) + dy);
    } else if (!revealFrame) {
      clip = clamp(clip + dy);
    }
    apply();
  };

  // A width change reflows the page and shifts scrollY. Height-only resizes,
  // such as a mobile URL bar collapsing, happen mid-scroll and don't count.
  const onResize = () => {
    if (innerWidth === lastWidth) {
      return;
    }
    lastWidth = innerWidth;
    const release = holdHeaderClip();
    requestAnimationFrame(() => requestAnimationFrame(release));
  };

  const onHeaderStep = () => {
    const next = header.offsetHeight;
    const follow = (value: number) =>
      value >= height ? next : Math.min(value, next);
    clip = follow(clip);
    if (pendingClip !== null) {
      pendingClip = follow(pendingClip);
    }
    height = next;
    apply();
  };

  apply();

  const dropdownObserver = new MutationObserver(onMenu);
  if (dropdown) {
    dropdownObserver.observe(dropdown, { attributeFilter: ["data-open"] });
  }
  addEventListener("scroll", onScroll, { passive: true, signal });
  addEventListener("resize", onResize, { passive: true, signal });
  matchMedia(HEADER_STEP).addEventListener("change", onHeaderStep, { signal });
  header.addEventListener("nav-menu", onMenu, { signal });
  // Mouse only: a tap on the bar is a tap on whatever it hits.
  header.addEventListener(
    "pointerenter",
    (event) => event.pointerType === "mouse" && reveal(),
    { signal },
  );
  // Focus can land on a link in the hidden part of the bar.
  header.addEventListener("focusin", reveal, { signal });

  signal.addEventListener("abort", () => {
    dropdownObserver.disconnect();
    stopReveal();
    clearTimeout(restoreTimer);
  });
}

export function useHeaderFold(headerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!headerRef.current) {
      return;
    }
    const controller = new AbortController();
    setupFold(headerRef.current, controller.signal);
    return () => controller.abort();
  }, [headerRef]);
}

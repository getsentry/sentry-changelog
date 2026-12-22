import { type RefObject, useEffect } from "react";
import { holdHeaderClip } from "./headerClip";

/** The sheet's closing fade in siteNav.css. */
const SHEET_FADE_MS = 100;

/**
 * Opens the menu sheet below the desktop breakpoint. It writes to the DOM
 * directly so the tap's own frame only starts the fade, and the costly work
 * waits. Follows GlobalNav.astro in getsentry/marketing-sites.
 */
function setupSheet(
  header: HTMLElement,
  backdrop: HTMLElement,
  signal: AbortSignal,
) {
  const menuButton =
    header.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const nav = header.querySelector<HTMLElement>("#primary-navigation");
  if (!(menuButton && nav)) {
    return;
  }

  const desktop = matchMedia("(min-width: 64rem)");
  const root = document.documentElement;
  let motionTimer = 0;
  let inertFrame = 0;
  let inertTimer = 0;
  let scrollLocked = false;
  let lockedScrollY = 0;

  // The header is inside the page's wrapper, so its siblings are everything
  // the sheet covers. Remember which ones this made inert, to leave alone any
  // that already were.
  const madeInert = new Set<Element>();
  const setBackgroundInert = (inert: boolean) => {
    if (!inert) {
      for (const el of madeInert) {
        el.removeAttribute("inert");
      }
      madeInert.clear();
      return;
    }
    for (const el of header.parentElement?.children ?? []) {
      if (el !== header && el !== backdrop && !el.hasAttribute("inert")) {
        el.setAttribute("inert", "");
        madeInert.add(el);
      }
    }
  };
  const cancelInert = () => {
    cancelAnimationFrame(inertFrame);
    clearTimeout(inertTimer);
  };
  // Restyling the whole page would hold back the frame that starts the fade,
  // so it waits until that frame is out.
  const setBackgroundInertAfterFrame = (inert: boolean) => {
    cancelInert();
    inertFrame = requestAnimationFrame(() => {
      inertTimer = window.setTimeout(() => setBackgroundInert(inert));
    });
  };

  const lockScroll = () => {
    if (scrollLocked) {
      return;
    }
    scrollLocked = true;
    lockedScrollY = scrollY;
    // Keep the space of a classic scrollbar, so nothing shifts. Only when one
    // is showing: a gutter on a short page would itself cause a shift.
    if (window.innerWidth > root.clientWidth) {
      root.style.scrollbarGutter = "stable";
    }
    root.style.overflow = "hidden";
  };
  const unlockScroll = () => {
    if (!scrollLocked) {
      return;
    }
    scrollLocked = false;
    root.style.overflow = "";
    root.style.scrollbarGutter = "";
    if (scrollY !== lockedScrollY) {
      scrollTo(0, lockedScrollY);
    }
  };

  const isOpen = () => nav.dataset.open === "true";

  const setOpen = (open: boolean) => {
    if (open === isOpen()) {
      return;
    }
    const sheet = open && !desktop.matches;
    const closing = !(open || desktop.matches);
    // Only an intentional open or close animates. Otherwise the menu would
    // fade when the viewport crosses the desktop breakpoint.
    if (sheet || closing) {
      nav.dataset.animate = "true";
    }
    nav.dataset.open = String(open);
    clearTimeout(motionTimer);
    if (closing) {
      motionTimer = window.setTimeout(() => {
        delete nav.dataset.animate;
      }, SHEET_FADE_MS);
    }
    // The overflow change can emit a scroll event, which must not move the
    // bar.
    const release = holdHeaderClip();
    header.dispatchEvent(new Event("nav-menu"));
    if (sheet) {
      lockScroll();
    } else {
      unlockScroll();
    }
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    backdrop.toggleAttribute("hidden", !sheet);
    setBackgroundInertAfterFrame(sheet);
    requestAnimationFrame(() => requestAnimationFrame(release));
  };

  const dismiss = () => {
    const restoreFocus = nav.contains(document.activeElement);
    setOpen(false);
    if (restoreFocus) {
      menuButton.focus();
    }
  };

  backdrop.addEventListener("click", dismiss, { signal });

  // The bar sits above the backdrop. While the sheet is open, a tap on the
  // logo or Get started closes the sheet and must not also follow the link.
  let swallowClick = false;
  header.addEventListener(
    "pointerdown",
    (event) => {
      swallowClick = false;
      const target = event.target as Node;
      if (!isOpen() || nav.contains(target) || menuButton.contains(target)) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      swallowClick = true;
      dismiss();
    },
    { capture: true, signal },
  );
  header.addEventListener(
    "click",
    (event) => {
      if (swallowClick) {
        swallowClick = false;
        event.preventDefault();
        event.stopPropagation();
      }
    },
    { capture: true, signal },
  );

  menuButton.addEventListener("click", () => setOpen(!isOpen()), { signal });
  nav.addEventListener(
    "click",
    (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        setOpen(false);
      }
    },
    { signal },
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        menuButton.focus();
      }
    },
    { signal },
  );
  // Back and forward swap the page under an open sheet.
  addEventListener("popstate", () => setOpen(false), { signal });
  desktop.addEventListener(
    "change",
    () => {
      clearTimeout(motionTimer);
      setOpen(false);
      delete nav.dataset.animate;
    },
    { signal },
  );

  signal.addEventListener("abort", () => {
    setOpen(false);
    clearTimeout(motionTimer);
    delete nav.dataset.animate;
    cancelInert();
    setBackgroundInert(false);
  });
}

export function useMobileSheet(
  headerRef: RefObject<HTMLElement | null>,
  backdropRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!(headerRef.current && backdropRef.current)) {
      return;
    }
    const controller = new AbortController();
    setupSheet(headerRef.current, backdropRef.current, controller.signal);
    return () => controller.abort();
  }, [headerRef, backdropRef]);
}

import { type RefObject, useEffect } from "react";
import { trackNavEvent } from "./track";

interface Panel {
  body: HTMLElement;
  item: HTMLElement;
  label: HTMLElement;
  trigger: HTMLButtonElement;
}

/**
 * Opens and moves the desktop dropdown. It writes to the DOM directly because
 * the surface has to be measured and placed before the opening transition
 * starts. Follows DropdownMenu.astro in getsentry/marketing-sites.
 */
function setupDropdown(root: HTMLElement, signal: AbortSignal) {
  const desktop = matchMedia("(min-width: 64rem)");
  const panels: Panel[] = [];
  for (const item of root.querySelectorAll<HTMLElement>("[data-panel]")) {
    const trigger = item.querySelector<HTMLButtonElement>(".site-nav-trigger");
    const label = item.querySelector<HTMLElement>(".site-nav-trigger-label");
    const body = item.querySelector<HTMLElement>("[data-dropdown-body]");
    if (trigger && label && body) {
      panels.push({ body, item, label, trigger });
    }
  }

  let active = -1;
  let isOpen = false;
  let suppressFocus = false;

  const leftInRoot = (el: HTMLElement) => {
    let left = 0;
    let node: HTMLElement | null = el;
    while (node && node !== root) {
      left += node.offsetLeft;
      node = node.offsetParent as HTMLElement | null;
    }
    return left;
  };

  // Sizes only change on resize or font load, so switching panels reads them
  // without forcing a new layout.
  const place = () => {
    for (const { label } of panels) {
      label.style.setProperty("--item-x", `${leftInRoot(label)}px`);
    }
    const panel = panels[active];
    if (!panel) {
      return;
    }
    const { body, trigger } = panel;
    const left = leftInRoot(trigger);
    root.style.setProperty("--tab-x", `${left}px`);
    root.style.setProperty("--tab-w", `${trigger.offsetWidth}px`);
    root.style.setProperty("--panel-w", `${body.offsetWidth}px`);
    root.style.setProperty("--panel-h", `${body.offsetHeight}px`);
    root.toggleAttribute("data-first", left < 1);
  };

  const setStates = () => {
    for (const [index, { item, trigger }] of panels.entries()) {
      if (index === active) {
        item.dataset.state = "active";
      } else {
        item.dataset.state = index < active ? "before" : "after";
      }
      trigger.setAttribute("aria-expanded", String(isOpen && index === active));
    }
  };

  const open = (index: number) => {
    if (isOpen && index === active) {
      return;
    }
    active = index;
    if (isOpen) {
      place();
      setStates();
      return;
    }
    // Jump into place under the trigger, then fade in.
    root.setAttribute("data-instant", "");
    place();
    isOpen = true;
    setStates();
    root.getBoundingClientRect();
    root.removeAttribute("data-instant");
    root.dataset.open = "true";
  };

  const close = () => {
    if (!isOpen) {
      return;
    }
    isOpen = false;
    root.dataset.open = "false";
    setStates();
  };

  for (const item of root.querySelectorAll<HTMLElement>(
    "[data-dropdown-item]",
  )) {
    const index = panels.findIndex((panel) => panel.item === item);
    const activate = () => {
      if (!desktop.matches) {
        return;
      }
      if (index === -1) {
        close();
      } else {
        open(index);
      }
    };
    item.addEventListener(
      "pointerenter",
      (event) => {
        if (event.pointerType !== "touch") {
          activate();
        }
      },
      { signal },
    );
    item.addEventListener(
      "focusin",
      () => {
        if (!suppressFocus) {
          activate();
        }
      },
      { signal },
    );

    const trigger = panels[index]?.trigger;
    if (!trigger) {
      continue;
    }
    // Remember how a press started and whether this panel was already
    // showing, before the press's focus can open it.
    let pointerType = "";
    let wasOpen = false;
    trigger.addEventListener(
      "pointerdown",
      (event) => {
        pointerType = event.pointerType;
        wasOpen = isOpen && active === index;
      },
      { signal },
    );
    // Hover and focus already open the panel, so a mouse click keeps it open.
    // A tap toggles from the state before the tap focused it, and Enter or
    // Space (detail 0) toggles.
    trigger.addEventListener(
      "click",
      (event) => {
        const from = event.detail === 0 ? "" : pointerType;
        pointerType = "";
        if (!desktop.matches) {
          return;
        }
        const shown = from ? wasOpen : isOpen && active === index;
        if (shown && (!from || from === "touch")) {
          close();
          return;
        }
        open(index);
        trackNavEvent(trigger.dataset.navEvent);
      },
      { signal },
    );
  }

  // Touch fires pointerleave after every tap, so only a real pointer leaving
  // the menu closes it.
  root.addEventListener(
    "pointerleave",
    (event) => {
      if (event.pointerType !== "touch") {
        close();
      }
    },
    { signal },
  );
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (!root.contains(event.target as Node | null)) {
        close();
      }
    },
    { signal },
  );
  // Pressing plain text or padding in the panel blurs the focused link with
  // no relatedTarget. That press is still inside the menu.
  let pressInside = false;
  root.addEventListener(
    "pointerdown",
    () => {
      pressInside = true;
    },
    { signal },
  );
  for (const type of ["pointerup", "pointercancel"]) {
    addEventListener(
      type,
      () => {
        pressInside = false;
      },
      { signal },
    );
  }
  root.addEventListener(
    "focusout",
    (event) => {
      if (!pressInside && !root.contains(event.relatedTarget as Node | null)) {
        close();
      }
    },
    { signal },
  );
  root.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && isOpen) {
        const trigger = panels[active]?.trigger;
        close();
        // Return focus without the focusin reopening the menu.
        suppressFocus = true;
        trigger?.focus();
        suppressFocus = false;
      }
    },
    { signal },
  );
  addEventListener(
    "scroll",
    () => {
      if (!root.contains(document.activeElement)) {
        close();
      }
    },
    { passive: true, signal },
  );
  desktop.addEventListener("change", close, { signal });
  addEventListener("pageshow", (event) => event.persisted && close(), {
    signal,
  });

  // Mobile sections count when they open. Opening one closes its siblings,
  // which fires toggle on them too.
  for (const details of root.querySelectorAll("details")) {
    details.addEventListener(
      "toggle",
      () => {
        if (details.open) {
          trackNavEvent(details.dataset.navEvent);
        }
      },
      { signal },
    );
  }

  const resizeObserver = new ResizeObserver(place);
  resizeObserver.observe(root);
  for (const { body } of panels) {
    resizeObserver.observe(body);
  }
  signal.addEventListener("abort", () => {
    resizeObserver.disconnect();
    close();
  });
}

export function useDropdown(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!rootRef.current) {
      return;
    }
    const controller = new AbortController();
    setupDropdown(rootRef.current, controller.signal);
    return () => controller.abort();
  }, [rootRef]);
}

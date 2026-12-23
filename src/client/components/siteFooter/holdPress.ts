const MIN_PRESS_MS = 130;

interface HoldPressOptions {
  /** Runs as the press starts. */
  onPress: () => void;
  /** Runs once data-pressed comes off after a release, not after a cancel. */
  onRelease: () => void;
}

/**
 * Holds `data-pressed` on an element long enough to show, since a tap can press
 * and release before :active ever paints. The release is listened for on the
 * window, so letting go anywhere ends the press. A scroll that starts on the
 * element cancels it. Follows packages/site/src/utils/hold-press.ts in
 * getsentry/marketing-sites. Returns its cleanup.
 */
export function holdPress(
  element: HTMLElement,
  { onPress, onRelease }: HoldPressOptions,
): () => void {
  const controller = new AbortController();
  const { signal } = controller;
  let pressedAt = 0;
  let releaseTimer = 0;
  let pressingPointer: number | null = null;

  element.addEventListener(
    "pointerdown",
    (event) => {
      if (event.button !== 0) return;
      window.clearTimeout(releaseTimer);
      pressingPointer = event.pointerId;
      pressedAt = performance.now();
      element.dataset.pressed = "";
      onPress();
    },
    { signal },
  );

  window.addEventListener(
    "pointerup",
    (event) => {
      if (event.pointerId !== pressingPointer) return;
      pressingPointer = null;
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(
        () => {
          delete element.dataset.pressed;
          onRelease();
        },
        Math.max(0, MIN_PRESS_MS - (performance.now() - pressedAt)),
      );
    },
    { signal },
  );

  window.addEventListener(
    "pointercancel",
    (event) => {
      if (event.pointerId !== pressingPointer) return;
      pressingPointer = null;
      window.clearTimeout(releaseTimer);
      delete element.dataset.pressed;
    },
    { signal },
  );

  return () => {
    controller.abort();
    window.clearTimeout(releaseTimer);
  };
}

"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { holdPress } from "./holdPress";
import rufusDog from "./rufus-dog.png";

// Rufus tips back on hover, squashes on press, and hops on release. The motion
// follows packages/site/src/components/organisms/Footer.astro in
// getsentry/marketing-sites.

const HOP_MS = 650;
/** A press mid-hop brings him down this fast, so he compresses on the ground. */
const LAND_MS = 90;
/** How long a keyboard press squashes him before he hops. */
const KEY_PRESS_MS = 130;
const RISE = "cubic-bezier(0.2, 0.7, 0.4, 1)";
const FALL = "cubic-bezier(0.6, 0, 0.8, 0.3)";
const HOP: Keyframe[] = [
  { easing: RISE, offset: 0, translate: "0 0" },
  { easing: FALL, offset: 0.3, translate: "0 -12%" },
  { easing: RISE, offset: 0.58, translate: "0 0" },
  { easing: FALL, offset: 0.72, translate: "0 -2.5%" },
  { offset: 0.86, translate: "0 0" },
  { offset: 1, translate: "0 0" },
];

export function Rufus() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dog = buttonRef.current;
    const image = dog?.querySelector("img");
    if (!dog || !image) return;

    let hopping: Animation | undefined;
    let keyPressTimer = 0;

    // Only one runs at a time, each starting from wherever he is, so rapid
    // clicks can't lift him any higher than one hop.
    const moveFromCurrentHeight = (
      [first, ...rest]: Keyframe[],
      duration: number,
    ) => {
      const current = getComputedStyle(image).translate;
      hopping?.cancel();
      hopping = image.animate(
        [
          { ...first, translate: current === "none" ? "0 0" : current },
          ...rest,
        ],
        { duration },
      );
    };
    const hop = () => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        moveFromCurrentHeight(HOP, HOP_MS);
      }
    };

    const stopHoldPress = holdPress(dog, {
      onPress: () => {
        if (hopping?.playState === "running") {
          moveFromCurrentHeight(
            [{ easing: "ease-in", translate: "0 0" }, { translate: "0 0" }],
            LAND_MS,
          );
        }
      },
      onRelease: hop,
    });

    // Enter and Space click with no pointer (detail is 0), so holdPress never
    // sees them.
    const onClick = (event: MouseEvent) => {
      if (event.detail !== 0) return;
      window.clearTimeout(keyPressTimer);
      hopping?.cancel();
      dog.dataset.pressed = "";
      keyPressTimer = window.setTimeout(() => {
        delete dog.dataset.pressed;
        hop();
      }, KEY_PRESS_MS);
    };
    dog.addEventListener("click", onClick);

    return () => {
      stopHoldPress();
      dog.removeEventListener("click", onClick);
      window.clearTimeout(keyPressTimer);
      hopping?.cancel();
    };
  }, []);

  return (
    <button
      aria-label="Make Rufus hop"
      className="site-footer__dog group cursor-pointer touch-manipulation rounded-md perspective-distant perspective-origin-[50%_-600px] [-webkit-tap-highlight-color:transparent] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-(--c-blurple)"
      ref={buttonRef}
      type="button"
    >
      <Image
        alt="Rufus the dog"
        className="pointer-events-none block h-auto w-full origin-bottom select-none motion-safe:transition-[transform,scale] motion-safe:duration-[300ms,650ms] motion-safe:ease-[var(--ease-spring),linear(0,0.75_10%,1.27_28%,1.1_42%,0.77_58%,1.09_72%,0.97_86%,1)] motion-safe:group-hover:rotate-x-12 motion-safe:group-data-pressed:scale-y-78 motion-safe:group-data-pressed:duration-[300ms,180ms] motion-safe:group-data-pressed:ease-(--ease-spring)"
        draggable={false}
        sizes="12rem"
        src={rufusDog}
      />
    </button>
  );
}

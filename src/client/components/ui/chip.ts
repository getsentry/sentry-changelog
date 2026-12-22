/**
 * The filter pill for a dark band. Follows
 * packages/site/src/components/atoms/Chip.astro in getsentry/marketing-sites.
 */
export const CHIP =
  "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-(--radius-pill) border-(length:--border-w) border-(--c-paper) bg-(--c-ink) px-2.5 py-[3px] font-sans text-sm leading-tight font-medium tracking-wider whitespace-nowrap text-(--c-white) uppercase no-underline transition-colors duration-150 hover:bg-(--c-gray-600) focus-visible:[outline:var(--focus-ring)] active:bg-(--c-gray-300) active:text-(--c-black) disabled:opacity-60";

/**
 * The raised surface boxes share: a 4px black ring, the large radius, and the
 * hard shadow. Callers add the fill.
 */
export const SURFACE =
  "rounded-(--radius-lg) border-(length:--border-w-bold) border-(--c-black) shadow-(--shadow-edge-md)";

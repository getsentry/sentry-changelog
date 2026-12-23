import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Follows packages/site/src/components/atoms/Button.astro in
// getsentry/marketing-sites. `outline` and `secondary` are its `ground="ink"`
// forms, since every changelog page is on ink. `solid` is the black button for
// colored boxes.
const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--radius-pill) text-center font-sans text-sm leading-tight font-bold tracking-wider uppercase no-underline select-none focus-visible:[outline:var(--focus-ring)]",
  {
    defaultVariants: { variant: "primary" },
    variants: {
      variant: {
        // The root holds a still shadow and only the face moves, so the shadow
        // never repaints mid-press.
        primary:
          "group/button isolate text-(--c-black) before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:translate-2 before:rounded-[inherit] before:bg-(--c-black) focus-visible:before:invisible",
        secondary:
          "border-4 border-transparent bg-(--c-white) bg-clip-padding px-[1em] py-[0.5em] text-(--c-text) transition-colors duration-150 hover:bg-(--c-gray-200) active:bg-(--c-gray-300) active:text-(--c-black)",
        outline:
          "border-4 border-(--c-white) bg-(--c-text) px-[1em] py-[0.5em] text-(--c-white) transition-colors duration-150 hover:bg-(--c-gray-500) active:bg-(--c-gray-300) active:text-(--c-black)",
        solid:
          "border-4 border-transparent bg-(--c-black) px-[1em] py-[0.5em] font-medium text-(--c-white) transition-colors duration-150 hover:bg-(--c-gray-600) active:bg-(--c-gray-300) active:text-(--c-black)",
      },
    },
  },
);

type Variants = VariantProps<typeof buttonVariants>;

function Face({ children, variant }: Variants & ComponentProps<"span">) {
  if (variant && variant !== "primary") {
    return children;
  }
  return (
    <span className="flex items-center justify-center rounded-[inherit] border-4 border-(--c-black) bg-(--c-yellow) px-[1em] py-[0.5em] transition-[translate,background-color] duration-300 ease-(--ease-spring) group-hover/button:translate-1 group-active/button:translate-2 group-active/button:bg-(--c-gray-100) motion-reduce:transition-none">
      {children}
    </span>
  );
}

export function Button({
  children,
  className,
  variant,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & Variants) {
  return (
    <button
      type="button"
      {...props}
      className={cn(buttonVariants({ variant }), className)}
    >
      <Face variant={variant}>{children}</Face>
    </button>
  );
}

export function ButtonLink({
  children,
  className,
  variant,
  ...props
}: ComponentProps<typeof Link> & Variants) {
  return (
    <Link {...props} className={cn(buttonVariants({ variant }), className)}>
      <Face variant={variant}>{children}</Face>
    </Link>
  );
}

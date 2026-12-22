import { cn } from "@/lib/utils";
import { ButtonLink } from "./ui/button";
import { SURFACE } from "./ui/chip";

/**
 * The call to action under an entry. Follows
 * apps/blog/src/components/mdx/PromoBanner.astro in getsentry/marketing-sites.
 */
export function PromoBox() {
  return (
    <div
      className={cn(
        SURFACE,
        "flex flex-col gap-6 bg-(--c-green) px-5 py-6 text-(--c-black) sm:px-9 sm:py-8 md:flex-row md:items-center md:gap-8",
      )}
    >
      <p className="flex-1 font-heading text-[2rem] leading-[0.9] text-balance uppercase sm:text-[2.5rem]">
        Your code is broken. Let’s fix it.
      </p>
      <ButtonLink
        className="self-start md:self-center"
        href="https://sentry.io/signup"
        variant="solid"
      >
        Get started
      </ButtonLink>
    </div>
  );
}

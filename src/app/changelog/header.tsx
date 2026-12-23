import { CopyPageMenu } from "@/client/components/copyPageMenu";
import { CHIP } from "@/client/components/ui/chip";
import { FitText } from "@/client/components/ui/fit-text";
import { RssIcon } from "@/client/components/ui/icons";

/**
 * The feed's headline, fitted to the column and tilted as the blog's is
 * (apps/blog/src/components/blog/Wordmark.astro in getsentry/marketing-sites).
 * The margins trim each line to its capitals and leave room for the tilt, as a
 * share of the width because the type is sized from it.
 */
export default function Header() {
  const line = "w-full origin-left -rotate-1 leading-[0.9]";
  return (
    <div className="section-container pt-4">
      <h1 className="flex w-full flex-col font-heading leading-[0.9] uppercase dlig">
        <span className="flex flex-col max-md:hidden">
          <FitText className={`mt-[1.05%] -mb-[0.82%] ${line}`}>
            Yes, we have a changelog
          </FitText>
        </span>
        <span className="flex flex-col md:hidden">
          <FitText className={`mt-[0.68%] ${line}`}>Yes, we have</FitText>
          <FitText className={`-mb-[2.53%] ${line}`}>a changelog</FitText>
        </span>
      </h1>
      <div className="flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <p className="text-base text-(--c-gray-300)">
          Stay up to date on everything big and small, from product updates to
          SDK changes.
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <CopyPageMenu />
          <a
            aria-label="Subscribe to RSS feed"
            className={CHIP}
            href="/changelog/feed.xml"
          >
            <RssIcon className="size-3.5" />
            RSS
          </a>
        </div>
      </div>
    </div>
  );
}

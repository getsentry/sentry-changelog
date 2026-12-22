import { cn } from "@/lib/utils";

/** One line of text scaled to fill its container. See src/styles/fit-text.css. */
export function FitText({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className={cn("text-fit", className)}>
      <span>
        <span>{children}</span>
      </span>
      {/* data-nosnippet keeps search engines from quoting the measuring copy. */}
      <span aria-hidden="true" data-nosnippet>
        {children}
      </span>
    </span>
  );
}

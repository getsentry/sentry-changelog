import type { ReactNode } from "react";

/** A page that is only a headline, a line of text and a way out. */
export function MessagePage({
  action,
  children,
  title,
}: {
  action: ReactNode;
  children: ReactNode;
  title: string;
}) {
  return (
    <div className="section-container flex flex-col items-center gap-6 py-24 text-center">
      <h1 className="font-heading text-6xl leading-[0.9] text-balance uppercase md:text-8xl">
        {title}
      </h1>
      <p className="text-lg text-(--c-gray-300)">{children}</p>
      {action}
    </div>
  );
}

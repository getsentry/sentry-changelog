import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "./icons";
import { FIELD } from "./search-field";

/**
 * A native select. Browsers that can style the open list draw it like the
 * site's menus, and the rest keep their own. See src/styles/select-picker.css.
 */
export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <div className={cn("relative", className)}>
      <select
        {...props}
        className={cn(
          FIELD,
          "select-picker cursor-pointer items-center pr-10 pl-3.5 font-medium",
        )}
      />
      <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-(--c-black)" />
    </div>
  );
}

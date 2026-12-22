import type { ReactNode } from "react";
import { NavLink } from "./NavLink";

interface NavButtonProps {
  children: ReactNode;
  className?: string;
  eventName: string;
  href: string;
  variant?: "primary" | "silent";
}

/**
 * On a primary button the link is the hit box and holds the still shadow.
 * Only the face moves, into the shadow.
 */
export function NavButton({
  children,
  className = "",
  eventName,
  href,
  variant = "primary",
}: NavButtonProps) {
  return (
    <NavLink
      className={`site-nav-cta site-nav-cta--${variant} ${className}`}
      eventName={eventName}
      href={href}
    >
      <span className="site-nav-cta-face">{children}</span>
    </NavLink>
  );
}

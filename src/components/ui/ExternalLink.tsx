import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** Text link that leaves the site. Always opens a new tab and says so to screen readers. */
export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`textlink ${className}`}>
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

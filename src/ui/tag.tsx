import { Link as RouterLink } from "react-router";

import { cn } from "@/lib/cn";

export interface TagProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

/**
 * Tag (§13) — taxonomy chip. Single-line Plex Mono 0.75rem lowercase,
 * radius-sm hairline outline; background stays transparent even when
 * hovered. Renders as a span unless `href` is provided — never a fake
 * link.
 */
export function Tag({ children, href, className }: TagProps) {
  const classes = cn(
    "inline-flex items-center rounded-sm border border-ink-100 bg-transparent px-2 py-1 font-mono text-xs lowercase leading-none text-ink-500 transition-colors duration-150 ease-blueprint hover:border-ink-500",
    className,
  );

  if (href) {
    return (
      <RouterLink to={href} className={classes}>
        {children}
      </RouterLink>
    );
  }
  return <span className={classes}>{children}</span>;
}
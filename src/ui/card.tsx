import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** `boxed` (default): surface panel with a hairline border. `bare`: no edge of its own. */
  variant?: "bare" | "boxed";
  /** Padding step; omitted it follows the variant (`boxed`→`md`, `bare`→`none`). */
  padding?: "none" | "sm" | "md" | "lg";
  /** Polymorphic element; defaults to `article`, or a link when `href` is set. */
  as?: ElementType;
  /** Makes the whole card a link (one tab stop, better than a nested link). */
  href?: string;
  /** Marks the link as a download, for a card that is a file. */
  download?: boolean | string;
  children: ReactNode;
  className?: string;
}

/** Padding steps as classes. `none` is the absence of one. */
const PAD: Record<NonNullable<CardProps["padding"]>, string | undefined> = {
  none: undefined,
  sm: `p-[var(--ui-sp-3)]`,
  md: `p-[var(--ui-s-5)]`,
  lg: `p-[var(--ui-s-6)]`,
};

/**
 * A card: a clipping surface. Everything visible inside it is composed by the
 * caller. Ported from the UI kit's `Card`, written in the portfolio's Tailwind
 * with UI kit tokens.
 *
 * It does NOT know about grids — width is the parent grid's business.
 */
export function Card({
  variant = "boxed",
  padding,
  as,
  href,
  download,
  children,
  className,
  ...rest
}: CardProps) {
  const defaultPadding = variant === "boxed" ? "md" : "none";
  const step = padding ?? defaultPadding;
  const padClass = PAD[step];

  const isLink = href != null && !as;
  const Component: ElementType = as ?? (isLink ? RouterLink : "article");

  return (
    <Component
      {...rest}
      {...(isLink ? { to: href, download } : {})}
      className={cn(
        "relative overflow-hidden",
        variant === "boxed" &&
          "bg-[var(--ui-surface)] border border-[var(--ui-line)] rounded-[var(--ui-r-md)] shadow-sm",
        padClass,
        className,
      )}
    >
      {children}
    </Component>
  );
}

import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionHeaderSize = "page" | "compact";
export type SectionHeaderAlign = "start" | "end";
export type SectionHeaderTitleType = "display-3" | "h1" | "h2" | "h3";

export interface SectionHeaderProps {
  /** The heading text. */
  title: string;
  /** Where the page sits — a `Breadcrumb`, above the title. */
  breadcrumb?: ReactNode;
  /** The small uppercase label above the title. */
  eyebrow?: string;
  /** One sentence under the title — a standfirst, not the content. */
  sub?: string;
  /** Actions opposite the title: a primary button, an export, a date control. */
  actions?: ReactNode;
  /** `page` heads a page; `compact` heads a card, panel or drawer. */
  size?: SectionHeaderSize;
  /** `page` only: a hairline under the header, setting content apart from its title. */
  divider?: boolean;
  /** Where the actions sit against the title block on a wide screen. */
  align?: SectionHeaderAlign;
  /** The brand's spectrum rule under the header. Landing-page mastheads only. */
  rule?: boolean;
  /** The title's type role — how big it looks. Separate from the outline level (`titleAs`). */
  titleType?: SectionHeaderTitleType;
  /** The outline level — what element the title renders as. Defaults from `size`. */
  titleAs?: ElementType;
  className?: string;
}

/**
 * The head of a page or a section: breadcrumb, eyebrow, title, one-line standfirst and actions.
 *
 * Ported from the UI kit's `SectionHeader`, written in the portfolio's Tailwind with UI kit tokens.
 */
export function SectionHeader({
  title,
  breadcrumb,
  eyebrow,
  sub,
  actions,
  size = "page",
  divider = false,
  align = "end",
  rule = false,
  titleType,
  titleAs,
  className,
}: SectionHeaderProps) {
  const role = titleType ?? (size === "page" ? "h2" : "h3");
  const Tag: ElementType = titleAs ?? (size === "page" ? "h1" : "h2");

  const titleClasses = cn(
    "font-display text-[var(--ui-ink)] text-wrap-balance",
    role === "display-3" &&
      "text-[var(--ui-t-display-3)] leading-[110%] tracking-[-0.015em] uppercase",
    // Page headers use headline size, not display size — display is for landing-page mastheads only.
    role === "h2" && size === "page"
      ? "text-[var(--ui-t-headline-1)] leading-[1.3] sm:text-[var(--ui-t-headline-2)]"
      : null,
    role === "h3" && size === "page" && "text-[var(--ui-t-title)] leading-[1.3]",
    size === "compact" && "text-[var(--ui-t-title)] leading-[1.3]",
  );

  const headerClasses = cn(
    "flex flex-col min-w-0 gap-[var(--ui-s-4)]",
    align === "end"
      ? "sm:flex sm:flex-row sm:items-end sm:justify-between sm:gap-0"
      : "sm:flex sm:flex-row sm:items-start sm:gap-0",
    className,
  );

  return (
    <>
      <header className={headerClasses}>
        <div className="min-w-0">
          {breadcrumb ? (
            <div className="mb-[var(--ui-sp-2)]">{breadcrumb}</div>
          ) : null}
          {eyebrow ? (
            <div className="mb-[var(--ui-s-4)]">
              <p className="eyebrow text-[var(--ui-link)]">{eyebrow}</p>
            </div>
          ) : null}
          <Tag className={titleClasses}>{title}</Tag>
          {sub ? (
            <p className="mt-[var(--ui-sp-2)] max-w-[38ch] text-[var(--ui-t-body-s)] text-[var(--ui-ink-3)]">
              {sub}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex-none flex flex-wrap items-center gap-[var(--ui-sp-3)]">
            {actions}
          </div>
        ) : null}
      </header>
      {divider ? (
        <div className="pb-[var(--ui-s-6)] mb-[var(--ui-s-6)] border-b border-[var(--ui-hair)]" aria-hidden="true" />
      ) : null}
      {rule ? (
        <div className="h-[1px] mb-[var(--ui-s-8)] rounded-[var(--ui-r-sm)] bg-[var(--ui-spectrum)]" aria-hidden="true" />
      ) : null}
    </>
  );
}

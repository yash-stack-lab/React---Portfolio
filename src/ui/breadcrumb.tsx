import type { MouseEvent } from "react";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  label: string;
  /** Omit on the current page — it renders as the non-interactive last crumb. */
  path?: string;
}

export interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  /** The trail's accessible name. Defaults to "Breadcrumb". Pass it when a page carries two trails. */
  label?: string;
  /** Takes over navigation — the crumb stays a real anchor; `preventDefault` hands it to the router. */
  onNavigate?: (path: string) => void;
  className?: string;
}

/**
 * A breadcrumb trail. The last item is the current page and is never a link — a link to where you
 * already are does nothing. Styled with UI kit tokens.
 */
export function Breadcrumb({ items, label = "Breadcrumb", onNavigate, className }: BreadcrumbProps) {
  const handle = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <nav aria-label={label} className={cn("flex flex-wrap items-center gap-1 text-[var(--ui-ink-3)]", className)}>
      <ol className="flex flex-wrap items-center gap-1 list-none m-0 p-0">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center">
              {index > 0 && (
                <span
                  className="flex-none h-3.5 w-3.5 rotate-45 border-b-0.5 border-r-0.5 border-[var(--ui-ink-3)] mx-[var(--ui-sp-3)] shrink-0"
                  aria-hidden="true"
                />
              )}
              {item.path && !isLast ? (
                <a
                  className={cn(
                    "inline-flex min-h-[24px] items-center text-[var(--ui-t-caption)] text-[var(--ui-link)] underline decoration-[var(--ui-link)]/40 underline-offset-4",
                    "transition-colors ease-blueprint hover:decoration-[var(--ui-link)] hover:text-[var(--ui-accent-900)]",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-focus)]",
                  )}
                  href={item.path}
                  onClick={handle(item.path)}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  className="text-[var(--ui-t-caption)] text-[var(--ui-ink)] font-medium"
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

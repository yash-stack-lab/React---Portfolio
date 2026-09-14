import { createElement } from "react";

import { cn } from "@/lib/cn";

/**
 * SectionHeading (§15) — the consistent editorial rhythm across all pages.
 *
 * Composition:
 *   eyebrow row: mono label + hairline rule expanding to the container edge
 *   headline:    Fraunces display-l
 *   description: optional right-hand column (4 of 12), body-s paper-ink
 *
 * `index` is optional — when provided it renders the "01 · " prefix before the
 * eyebrow label. Existing content passes the full index inline ("Work / 01"),
 * which renders as-is; both spellings are supported.
 */
export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "start",
  id,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  index?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  id?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const eyebrowLabel = eyebrow
    ? index
      ? `${index} · ${eyebrow}`
      : eyebrow
    : undefined;

  return (
    <div className={cn("w-full", align === "center" && "mx-auto text-center")}>
      {eyebrowLabel ? (
        <div className={cn("flex items-center gap-4", align === "center" && "justify-center")}>
          <p className="eyebrow whitespace-nowrap text-accent">
            — {eyebrowLabel}
          </p>
          <div
            aria-hidden="true"
            className={cn(
              "h-px min-w-4 flex-1 bg-ink-100",
              align === "center" && "hidden",
            )}
          />
        </div>
      ) : null}

      <div
        className={cn(
          "mt-6 grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8",
          align === "center" && "justify-items-center",
        )}
      >
        {createElement(
          Heading,
          {
            className: cn(
              "font-display text-display-l text-ink-900",
              align === "center" && "text-center",
              description ? "lg:col-span-8" : "lg:col-span-12",
            ),
            ...(id ? { id } : {}),
          },
          title,
        )}
        {description ? (
          <p
            className={cn(
              "max-w-[38ch] text-body-s text-ink-500",
              align === "start" ? "lg:col-span-4 lg:col-start-9 lg:pb-1" : "text-center",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
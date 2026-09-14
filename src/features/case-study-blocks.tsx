import { useEffect, useRef, useState, type ReactElement } from "react";

import { sectionEyebrow, sectionId } from "@/lib/case-study";
import { externalLinkProps } from "@/lib/links";
import type { CaseStudySection } from "@/types";
import type { ProjectMedia } from "@/types";
import { ArchitectureDiagram } from "@/ui/architecture-diagram";
import { Button } from "@/ui/button";
import { GitHubIcon } from "@/ui/icons";

/**
 * Case-study block renderers (project-showcase §8).
 *
 * One switch on `section.kind`; adding a future section kind means adding
 * one union member in the types and one render case here — nothing else.
 * Every block is wrapped in the same editorial shell: a `.eyebrow` mono
 * label (custom or derived) above a display-face `<h2>` that doubles as the
 * TOC anchor (`#…` from `sectionId`).
 *
 * Presence contract: a section that has no data is not in the array; this
 * component only renders what is passed in — it never pads or fabricates.
 */
export function CaseStudyBlocks({
  sections,
}: {
  sections: CaseStudySection[];
}): ReactElement {
  return (
    <div className="space-y-16">
      {sections.map((section, index) => (
        <section
          key={`block-${index}`}
          id={sectionId(section)}
          className="scroll-mt-28"
        >
          <Block section={section} index={index} />
        </section>
      ))}
    </div>
  );
}

/** Editorial shell + kind switch. Kept separate so the map stays flat. */
function Block({
  section,
  index,
}: {
  section: CaseStudySection;
  index: number;
}): ReactElement {
  const isLead = "lead" in section && section.lead === true;

  return (
    <>
      <p className="eyebrow text-accent">{sectionEyebrow(section, index)}</p>
      {!isLead ? (
        <h2 className="mt-3 font-display text-display-m text-ink-900">
          {section.heading}
        </h2>
      ) : null}

      {(() => {
        switch (section.kind) {
          case "prose":
            return <ProseBlock section={section} />;
          case "datagrid":
            return <DataGridBlock section={section} />;
          case "features":
            return <FeaturesBlock section={section} />;
          case "diagram":
            return <DiagramBlock section={section} />;
          case "architecture":
            return <ArchitectureBlock section={section} />;
          case "gallery":
            return <GalleryBlock figures={section.figures} />;
          case "links":
            return <LinksBlock section={section} />;
          case "quote":
            return <QuoteBlock section={section} />;
          default:
            // A future section kind renders nothing until it ships a
            // renderer — never crash on unknown-but-typed kinds.
            return null;
        }
      })()}
    </>
  );
}

function ProseBlock({
  section,
}: {
  section: Extract<CaseStudySection, { kind: "prose" }>;
}): ReactElement | null {
  return (
    <div className="max-w-[62ch]">
      {section.paragraphs.map((paragraph, j) => (
        <p
          key={j}
          className={
            section.lead === true
              ? "text-body-l text-ink-700"
              : "text-body text-ink-500 [&:not(:last-child)]:mb-4"
          }
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function DataGridBlock({
  section,
}: {
  section: Extract<CaseStudySection, { kind: "datagrid" }>;
}): ReactElement {
  return (
    <dl className="grid gap-px border border-ink-100 bg-ink-100">
      {section.rows.map(([label, value], i) => (
        <div
          key={`row-${i}`}
          className="flex flex-col gap-1 bg-paper-50 px-4 py-3 sm:flex-row sm:items-baseline sm:gap-6"
        >
          <dt className="w-44 shrink-0 font-mono text-caption uppercase tracking-wider text-ink-500">
            {label}
          </dt>
          <dd className="text-body text-ink-900">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function FeaturesBlock({
  section,
}: {
  section: Extract<CaseStudySection, { kind: "features" }>;
}): ReactElement {
  return (
    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {section.items.map((item, i) => (
        <div key={`feature-${i}`}>
          <dt className="font-display text-title text-ink-900">{item.term}</dt>
          <dd className="mt-2 text-body text-ink-500">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function DiagramBlock({
  section,
}: {
  section: Extract<CaseStudySection, { kind: "diagram" }>;
}): ReactElement {
  return (
    <figure>
      <div
        className="overflow-x-auto"
        aria-label={section.diagram.alt}
        role="img"
        // Trusted, hand-authored inline SVG from our own content files —
        // `currentColor`-aware so it adapts to the active theme.
        dangerouslySetInnerHTML={{ __html: section.diagram.svg }}
      />
      {section.diagram.caption ? (
        <figcaption className="mt-3 font-mono text-caption text-ink-500">
          {section.diagram.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function GalleryBlock({ figures }: { figures: ProjectMedia[] }): ReactElement {
  return <GalleryGrid figures={figures} />;
}

function ArchitectureBlock({
  section,
}: {
  section: Extract<CaseStudySection, { kind: "architecture" }>;
}): ReactElement {
  return (
    <figure>
      <ArchitectureDiagram architecture={section.architecture} />
      {section.architecture.caption ? (
        <figcaption className="mt-3 font-mono text-caption text-ink-500">
          {section.architecture.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Grid of figures + a lightweight, keyboard-accessible lightbox.
 * ESC / ← / → navigate, backdrop click closes, focus returns to the
 * triggering button on close, body scroll is locked while open.
 */
function GalleryGrid({ figures }: { figures: ProjectMedia[] }): ReactElement {
  const [active, setActive] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (active === null) return;

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
      } else if (event.key === "ArrowRight") {
        setActive((i) => (i === null ? i : (i + 1) % figures.length));
      } else if (event.key === "ArrowLeft") {
        setActive((i) =>
          i === null ? i : (i - 1 + figures.length) % figures.length,
        );
      } else if (event.key === "Tab") {
        // Close is the dialog's only focusable — keep Tab from leaking behind the overlay.
        event.preventDefault();
        closeRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, figures.length]);

  const figure = active !== null ? figures[active] : undefined;

  const close = () => {
    setActive(null);
    lastTrigger.current?.focus();
  };

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {figures.map((fig, i) => (
          <figure key={fig.src}>
            <button
              type="button"
              ref={(el) => {
                triggers.current[i] = el;
              }}
              onClick={() => {
                lastTrigger.current = triggers.current[i] ?? null;
                setActive(i);
              }}
              className="block w-full text-left"
              aria-label={`View larger image: ${fig.alt}`}
            >
              <img
                src={fig.src}
                alt={fig.alt}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-radius-sm border border-ink-100 object-cover"
              />
            </button>
            {fig.caption ? (
              <figcaption className="mt-2 font-mono text-caption text-ink-500">
                {fig.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      {figure ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900/80 p-4 sm:p-8"
          onClick={close}
        >
          <div
            className="relative max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={figure.src}
              alt={figure.alt}
              className="max-h-[85vh] w-auto rounded-radius-sm border border-ink-100 bg-paper-50 object-contain"
            />
            <div className="mt-3 flex items-center justify-between gap-6">
              <p className="font-mono text-caption text-paper-50/80">
                {figure.caption}
              </p>
              <p className="shrink-0 font-mono text-caption text-paper-50/60">
                {active !== null ? active + 1 : 0} / {figures.length}
              </p>
            </div>
          </div>
          <Button
            asChild
            variant="ghost"
            className="absolute right-4 top-4"
            ref={closeRef}
          >
            <button type="button" onClick={close}>
              Close
            </button>
          </Button>
        </div>
      ) : null}
    </>
  );
}

function LinksBlock({
  section,
}: {
  section: Extract<CaseStudySection, { kind: "links" }>;
}): ReactElement {
  return (
    <div className="flex flex-wrap gap-4">
      {section.links.map((link, i) => (
        <Button
          asChild
          key={`link-${i}`}
          variant={link.type === "github" ? "ghost" : "primary"}
        >
          <a href={link.url} {...externalLinkProps()}>
            {link.type === "github" ? (
              <GitHubIcon className="h-4 w-4" />
            ) : null}
            {link.label}
          </a>
        </Button>
      ))}
    </div>
  );
}

function QuoteBlock({
  section,
}: {
  section: Extract<CaseStudySection, { kind: "quote" }>;
}): ReactElement {
  return (
    <blockquote className="border-l-2 border-accent pl-6">
      <p className="font-display text-display-m text-ink-900">{section.text}</p>
      {section.attribution ? (
        <cite className="mt-2 block font-mono text-caption text-ink-500 not-italic">
          {section.attribution}
        </cite>
      ) : null}
    </blockquote>
  );
}
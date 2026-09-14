import { createElement } from "react";
import { Link } from "react-router";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Project } from "@/types";
import { GitHubIcon } from "@/ui/icons";
import { Tag } from "@/ui/tag";
import { externalLinkProps } from "@/lib/links";

function formatIndex(order: number): string {
  return String(order).padStart(3, "0");
}

export function ProjectCard({
  project,
  className,
  headingLevel = "h3",
}: {
  project: Project;
  className?: string;
  headingLevel?: "h2" | "h3";
}) {
  const padded = formatIndex(project.order ?? 0);
  const domains = project.category.domains ?? [];
  const primary = domains[0];

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-lg border border-ink-100 bg-surface shadow-1 transition ease-blueprint hover:border-ink-300 hover:shadow-2",
        className,
      )}
    >
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <p className="font-mono text-data font-medium uppercase tracking-[0.1em] text-ink-500">
          {padded} · {project.category.scope}
          {primary ? (
            <>
              {" · "}
              <span className="sr-only">Category: </span>
              {primary.charAt(0).toUpperCase() + primary.slice(1)}
            </>
          ) : null}
        </p>

        {createElement(
          headingLevel,
          { className: "font-display text-display-m leading-tight text-ink-900 transition-colors ease-blueprint group-hover:text-accent" },
          <Link
            to={`/work/${project.slug}`}
            prefetch="intent"
          >
            {project.title}
          </Link>,
        )}

        <p className="line-clamp-3 max-w-[38ch] text-body-s text-ink-500">
          {project.summary}
        </p>

        {project.technologies?.some((t) => t.verified) ? (
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {project.technologies
              .filter((t) => t.verified)
              .map((t) => (
                <Tag key={t.name}>{t.name}</Tag>
              ))}
          </div>
        ) : null}

        <div className="mt-auto flex items-center gap-4 pt-2">
          {project.links?.some((l) => l.type === "github") ? (
            <a
              href={project.links.find((l) => l.type === "github")!.url}
              {...externalLinkProps()}
              className="inline-flex items-center gap-2 text-ink-500 transition-colors ease-blueprint hover:text-ink-900"
              aria-label={`${project.title} on GitHub (opens in new tab)`}
            >
              <GitHubIcon className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-caption uppercase">Source</span>
            </a>
          ) : null}

          <Link
            to={`/work/${project.slug}`}
            prefetch="intent"
            className="ml-auto inline-flex items-center gap-1.5 font-mono text-caption text-ink-500 transition-colors ease-blueprint hover:text-ink-900"
          >
            Case study
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-150 ease-blueprint group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
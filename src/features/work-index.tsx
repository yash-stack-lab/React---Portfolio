import { useMemo } from "react";
import { Link, useSearchParams } from "react-router";

import { PageShell } from "@/layout/page-shell";
import { ProjectCard } from "@/ui/project-card";
import { SectionHeading } from "@/ui/section-heading";
import { Seo } from "@/layout/seo";
import { FilterBar } from "@/ui/filter-bar";
import { projects } from "@/content/projects";
import { applyCategoryFilter, byOrder, domainLabel } from "@/lib/projects";
import type { ProjectDomain } from "@/types";

const ordered = [...projects].sort(
  (a, b) =>
    Number(b.featured ?? false) - Number(a.featured ?? false) || byOrder(a, b),
);

export default function WorkIndexPage() {
  const [searchParams] = useSearchParams();
  const domains = useMemo(
    () => [...new Set(projects.flatMap((p) => p.category.domains ?? []))],
    [],
  );

  const rawCat = searchParams.get("cat");
  const cat: ProjectDomain | "all" | null =
    rawCat && (rawCat === "all" || domains.includes(rawCat as ProjectDomain))
      ? (rawCat as ProjectDomain | "all")
      : null;

  const filtered = applyCategoryFilter(ordered, cat);

  return (
    <>
      <Seo
        title={cat && cat !== "all" ? `${domainLabel(cat)} — Work` : "Work"}
              description="Three web applications, built end-to-end."
        path="/work"
      />
      <PageShell>
        <section className="pb-20 pt-8 sm:pb-28 sm:pt-10">
          <SectionHeading
            as="h1"
            eyebrow="Work / 01"
            title="Work"
        description="Three web applications, built end-to-end."
          />
          {projects.length > 4 ? <FilterBar domains={domains} /> : null}

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <ProjectCard key={project.slug} project={project} headingLevel="h2" />
              ))}
            </div>
          ) : (
            <p className="mt-10 font-mono text-caption text-ink-500">
              00 projects filed under "{cat && domainLabel(cat)}".{" "}
              <Link
                to="/work"
                className="underline decoration-ink-300 underline-offset-4 transition-colors ease-blueprint hover:text-ink-900 hover:decoration-ink-900"
              >
                Try another category
              </Link>
            </p>
          )}
        </section>
      </PageShell>
    </>
  );
}
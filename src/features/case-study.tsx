import { Link, NavLink, useParams } from "react-router";

import { PageShell } from "@/layout/page-shell";
import { Seo } from "@/layout/seo";
import { externalLinkProps } from "@/lib/links";
import { absoluteUrl } from "@/lib/meta";
import { collectHeadings } from "@/lib/case-study";
import { projects } from "@/content/projects";
import {
  domainLabel,
  getPrevNext,
  getProject,
  getRelated,
} from "@/lib/projects";
import { Button } from "@/ui/button";
import { GitHubIcon } from "@/ui/icons";
import { GridRuler } from "@/ui/grid-ruler";
import { ProjectCard } from "@/ui/project-card";
import { Reveal } from "@/ui/reveal";
import { Tag } from "@/ui/tag";
import { CaseStudyBlocks } from "@/features/case-study-blocks";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug, projects) : undefined;

  if (!project) {
    return (
      <>
        <Seo title="Not found" />
        <PageShell>
          <section className="py-32 text-center">
            <div className="mx-auto max-w-[52ch] space-y-6">
              <p className="eyebrow text-accent">Error 404</p>
              <h1 className="font-display text-display-xl text-ink-900">
                This page wandered off.
              </h1>
              <p className="text-body-l text-ink-500">
                The link may be broken, or the page moved.
              </p>
              <Button asChild variant="primary">
                <NavLink to="/">Back home</NavLink>
              </Button>
            </div>
          </section>
        </PageShell>
      </>
    );
  }

  const { prev, next } = getPrevNext(project.slug, projects);
  const related = getRelated(project.slug, projects);
  const headings = collectHeadings(project.sections ?? []);
  const padded = String(project.order ?? 0).padStart(3, "0");
  const scope = project.category.scope;
  const domain = project.category.domains?.[0];
  const verifiedTechnologies = project.technologies?.filter((t) => t.verified);
  const ogImageUrl = project.hero?.src ? absoluteUrl(project.hero.src) : undefined;

  return (
    <>
      <Seo
        title={`${project.title} — Case Study`}
        description={project.summary}
        path={`/work/${project.slug}`}
        type="article"
        {...(ogImageUrl ? { image: ogImageUrl } : {})}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: `${project.title} — Case Study`,
            url: absoluteUrl(`/work/${project.slug}`),
            description: project.summary,
            author: {
              "@type": "Person",
              name: "Yash Kashti",
            },
          },
        ]}
      />
      <PageShell>
        {project.sections && project.sections.length > 0 ? <GridRuler /> : null}

        <Reveal>
          <header className="pb-12 pt-6 sm:pb-16 sm:pt-8">
            <p className="eyebrow text-accent">Work / {padded}</p>
            <h1 className="mt-4 font-display text-display-l text-ink-900">
              {project.title}
            </h1>
            <p className="mt-6 max-w-[62ch] text-body-l text-ink-500">
              {project.summary}
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="font-mono text-caption text-ink-500">Scope</dt>
                <dd className="mt-1 text-body text-ink-900">{scope}</dd>
              </div>
              {domain ? (
                <div>
                  <dt className="font-mono text-caption text-ink-500">
                    Category
                  </dt>
                  <dd className="mt-1 text-body text-ink-900">
                    {domainLabel(domain)}
                  </dd>
                </div>
              ) : null}
              {project.year ? (
                <div>
                  <dt className="font-mono text-caption text-ink-500">Year</dt>
                  <dd className="mt-1 text-body text-ink-900">
                    {project.year}
                  </dd>
                </div>
              ) : null}
              {project.status ? (
                <div>
                  <dt className="font-mono text-caption text-ink-500">
                    Status
                  </dt>
                  <dd className="mt-1 flex items-center gap-2 text-body text-ink-900">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    <span className="font-mono text-caption uppercase tracking-wide">
                      {project.status}
                    </span>
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-8 flex flex-wrap gap-4">
              {project.links?.map((link) => (
                <Button
                  asChild
                  key={link.type}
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

            {verifiedTechnologies && verifiedTechnologies.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-2">
                {verifiedTechnologies.map((t) => (
                  <Tag key={t.name}>{t.name}</Tag>
                ))}
              </div>
            ) : null}

            {project.hero ? (
              <figure className="mt-10 overflow-hidden rounded-radius-sm border border-ink-100">
                <img
                  src={project.hero.src}
                  alt={project.hero.alt}
                  className="aspect-[16/9] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={900}
                />
                {project.hero.caption ? (
                  <figcaption className="border-t border-ink-100 bg-paper-100 px-4 py-2 font-mono text-caption text-ink-500">
                    {project.hero.caption}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}
          </header>
        </Reveal>

        {headings.length > 0 ? (
          <nav
            aria-label="On this page"
            className="border-y border-ink-100 py-4"
          >
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              <span className="font-mono text-caption uppercase tracking-wider text-ink-500">
                Contents
              </span>
              {headings.map((heading) => (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  className={`font-mono text-caption text-ink-500 transition-colors ease-blueprint hover:text-accent ${focusRing}`}
                >
                  {heading.label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}

        {project.sections && project.sections.length > 0 ? (
          <div className="py-12">
            <CaseStudyBlocks sections={project.sections} />
          </div>
        ) : null}

        <nav
          aria-label="Project navigation"
          className="mt-16 border-t border-ink-100 py-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {prev ? (
              <Link
                to={`/work/${prev.slug}`}
                prefetch="intent"
                className="group flex flex-col gap-1"
              >
                <span className="font-mono text-caption text-ink-500 transition-colors ease-blueprint group-hover:text-ink-900">
                  ← {String(prev.order ?? 0).padStart(3, "0")} · {prev.title}
                </span>
              </Link>
            ) : (
              <NavLink
                to="/work"
                className="font-mono text-caption text-ink-500 transition-colors ease-blueprint hover:text-ink-900"
              >
                ← All work
              </NavLink>
            )}

            {next ? (
              <Link
                to={`/work/${next.slug}`}
                prefetch="intent"
                className="group flex flex-col gap-1 text-right"
              >
                <span className="font-mono text-caption text-ink-500 transition-colors ease-blueprint group-hover:text-ink-900">
                  {String(next.order ?? 0).padStart(3, "0")} · {next.title} →
                </span>
              </Link>
            ) : (
              <NavLink
                to="/work"
                className="text-right font-mono text-caption text-ink-500 transition-colors ease-blueprint hover:text-ink-900"
              >
                All work →
              </NavLink>
            )}
          </div>
        </nav>

        {related.length > 0 ? (
          <section
            aria-labelledby="related-heading"
            className="mt-8 border-t border-ink-100 pt-12"
          >
            <p className="eyebrow text-accent">— Explore —</p>
            <h2
              id="related-heading"
              className="mt-3 font-display text-display-m text-ink-900"
            >
              Related work
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </section>
        ) : null}
      </PageShell>
    </>
  );
}
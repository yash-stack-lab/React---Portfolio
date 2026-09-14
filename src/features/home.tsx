import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { PageShell } from "@/layout/page-shell";
import { ProjectCard } from "@/ui/project-card";
import { Reveal } from "@/ui/reveal";
import { SectionHeading } from "@/ui/section-heading";
import { Seo } from "@/layout/seo";
import { Tag } from "@/ui/tag";
import { SocialIcon } from "@/ui/icons";
import { absoluteUrl } from "@/lib/meta";
import { externalLinkProps } from "@/lib/links";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experiences } from "@/content/experience";
import { experiments } from "@/content/lab";
import { skills } from "@/content/skills";
import { site, socials } from "@/content/site";

const textLinkClass =
  "font-mono text-caption text-ink-500 transition-colors ease-blueprint hover:text-ink-900";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  url: absoluteUrl("/"),
  image: absoluteUrl("/og-image.png"),
  description: profile.tagline,
  jobTitle: profile.roles[0],
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  email: `mailto:${profile.email}`,
  sameAs: socials.map((s) => s.url),
};

export default function HomePage() {
  const ordered = [...projects].sort(
    (a, b) => (a.order ?? Infinity) - (b.order ?? Infinity),
  );

  return (
    <>
      <Seo
        description={profile.tagline}
        path="/"
        jsonLd={[personJsonLd]}
      />
      <PageShell>
        <section className="py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="max-w-[52ch] space-y-8">
                <Reveal>
                  <p className="eyebrow text-accent">
                    {profile.roles.join(" · ")}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h1 className="font-display text-display-xl text-ink-900">
                    {profile.name}
                  </h1>
                </Reveal>
                <Reveal delay={160}>
                  <p className="max-w-[42ch] sm:max-w-[48ch] text-body-l text-ink-700">
                    {profile.tagline}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button asChild size="lg" variant="primary">
                      <NavLink to="/work" prefetch="intent" viewTransition>
                        See the work
                      </NavLink>
                    </Button>
                    <Button asChild size="lg" variant="ghost">
                      <NavLink to="/contact" prefetch="intent" viewTransition>
                        Get in touch
                      </NavLink>
                    </Button>
                  </div>
                </Reveal>
              </div>
            </div>

            <Reveal delay={140} className="lg:col-span-5">
              <aside className="relative h-full overflow-hidden rounded-lg border border-ink-100 bg-surface shadow-1">
                <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
                <div className="relative flex h-full flex-col p-7 sm:p-9">
                  <p className="font-mono text-eyebrow uppercase tracking-[0.12em] text-ink-500">
                    Currently
                  </p>
                  <p className="mt-3 text-body-l font-medium text-ink-900">
                    Software Engineer at Cybage
                  </p>
                  <dl className="mt-6 space-y-0 divide-y divide-ink-100 border-y border-ink-100">
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="font-mono text-caption text-ink-500">Based in</dt>
                      <dd className="text-right text-body text-ink-900">{site.locality}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="font-mono text-caption text-ink-500">Degree</dt>
                      <dd className="text-right text-body text-ink-900">{profile.degree}</dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <a
                      href={`mailto:${site.email}`}
                      className="font-mono text-caption text-accent underline decoration-accent/40 underline-offset-4 transition-colors ease-blueprint hover:decoration-accent"
                    >
                      {site.email}
                    </a>
                    <div className="flex items-center gap-1">
                      {socials.map((s) => (
                        <a
                          key={s.label}
                          href={s.url}
                          {...externalLinkProps()}
                          aria-label={`${s.label} (opens in new tab)`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-500 transition-colors ease-blueprint hover:bg-ink-100 hover:text-ink-900"
                        >
                          <span className="sr-only">{s.label}</span>
                          <SocialIcon
                            platform={s.platform}
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </section>

        <Reveal>
          <section className="py-24 sm:py-32">
            <SectionHeading
              eyebrow="Go further"
              title="Selected work"
              description="Three web applications, built end-to-end."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {ordered.map((project, i) => (
                <Reveal key={project.slug} delay={i * 70} className="h-full">
                  <ProjectCard className="h-full" project={project} />
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="py-24 sm:py-32">
            <SectionHeading
              eyebrow="What I work with"
              title="Capabilities"
              description="Languages, frameworks and tools I use to build things."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Tag key={skill.name} className="px-4 py-1.5 text-ink-500">
                  {skill.name}
                </Tag>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4 border-t border-ink-100 pt-4">
              <span className="font-mono text-caption text-ink-500">
                {skills.length} technologies
              </span>
              <NavLink
                to="/capabilities"
                viewTransition
                className={textLinkClass}
              >
                Full detail →
              </NavLink>
            </div>
          </section>
        </Reveal>

        {/* Lab renders only when experiments exist (content-honesty rule — design-system §12). */}
        {experiments.length > 0 ? (
          <Reveal>
            <section className="py-24 sm:py-32">
              <SectionHeading
                eyebrow="Lab"
                title="Small experiments"
                description="A workspace for small experiments."
              />
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {experiments.slice(0, 3).map((exp) => (
                  <div
                    key={exp.title}
                    className="rounded-md border border-ink-100 p-6"
                  >
                    <p className="font-mono text-caption text-ink-500">
                      {exp.date}
                    </p>
                    <p className="mt-2 text-body text-ink-900">{exp.title}</p>
                    <p className="mt-1 font-mono text-caption text-ink-500">
                      {exp.status}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <NavLink to="/lab" viewTransition className={textLinkClass}>
                  View all →
                </NavLink>
              </div>
            </section>
          </Reveal>
        ) : null}

        <Reveal>
          <section className="py-24 sm:py-32">
            <SectionHeading
              eyebrow="Journey"
              title="How I got here"
            />
            <div className="mt-10 space-y-6">
              {experiences.map((exp) => (
                <div
                  key={exp.period}
                  className="grid gap-2 border-l-2 border-ink-100 pl-6 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <p className="font-mono text-caption text-ink-500">
                    {exp.period}
                  </p>
                  <div>
                    <p className="text-body-l text-ink-900">
                      {"degree" in exp
                        ? exp.degree
                        : `${exp.role} — ${exp.organization}`}
                    </p>
                    <p className="mt-1 font-mono text-caption text-ink-500">
                      {"institution" in exp
                        ? exp.institution
                        : exp.organization}
                    </p>
                    {exp.location ? (
                      <p className="mt-1 font-mono text-caption text-ink-500">
                        {exp.location}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4 border-t border-ink-100 pt-4">
              <span className="font-mono text-caption text-ink-500">
                {experiences.length} milestones
              </span>
              <NavLink
                to="/experience"
                viewTransition
                className={textLinkClass}
              >
                Full timeline →
              </NavLink>
            </div>
          </section>
        </Reveal>
      </PageShell>
    </>
  );
}

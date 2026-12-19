import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { Card } from "@/ui/card";
import { Container } from "@/ui/container";
import { PageShell } from "@/layout/page-shell";
import { Reveal } from "@/ui/reveal";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
import { Seo } from "@/layout/seo";
import { Tag } from "@/ui/tag";
import { SocialIcon } from "@/ui/icons";
import { absoluteUrl } from "@/lib/meta";
import { externalLinkProps } from "@/lib/links";
import { profile } from "@/content/profile";
import { experiences } from "@/content/experience";
import { experiments } from "@/content/lab";
import { skills } from "@/content/skills";
import { site, socials } from "@/content/site";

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
  return (
    <>
      <Seo
        description={profile.tagline}
        path="/"
        jsonLd={[personJsonLd]}
      />
      <PageShell>
        {/* Hero — white section */}
        <Section surface="white">
          <Container width="reading">
            <Reveal>
              <div className="space-y-[var(--ui-s-5)]">
                <p className="eyebrow text-[var(--ui-link)]">
                  {profile.roles.join(" · ")}
                </p>
                <h1 className="font-display text-[var(--ui-t-display-1)] leading-[102%] tracking-tight text-[var(--ui-ink)]">
                  {profile.name}
                </h1>
                <p className="mt-[var(--ui-sp-4)] max-w-[42ch] text-[var(--ui-t-body-1)] leading-[1.65] text-[var(--ui-ink-3)]">
                  {profile.tagline}
                </p>
                <div className="mt-[var(--ui-s-5)] flex flex-wrap gap-[var(--ui-sp-5)]">
                  <Button asChild size="lg" variant="solid">
                    <NavLink to="/contact" prefetch="intent" viewTransition>
                      Get in touch
                    </NavLink>
                  </Button>
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>

        {/* Currently aside — subtle band */}
        <Section surface="subtle">
          <Container width="reading">
            <Reveal delay={140}>
              <aside className="relative h-full overflow-hidden rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-surface)] shadow-sm">
                <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
                <div className="relative flex h-full flex-col p-[var(--ui-s-6)] sm:p-[var(--ui-s-8)]">
                  <p className="font-mono text-[var(--ui-t-eyebrow)] uppercase tracking-[var(--ui-tracking-widest)] text-[var(--ui-link)]">
                    Currently
                  </p>
                  <p className="mt-[var(--ui-sp-4)] text-[var(--ui-t-headline-3)] font-medium text-[var(--ui-ink)]">
                    Software Engineer at Cybage
                  </p>
                  <dl className="mt-[var(--ui-s-5)] space-y-0 divide-y divide-[var(--ui-line)] border-y border-[var(--ui-line)]">
                    <div className="flex items-baseline justify-between gap-[var(--ui-s-4)] py-[var(--ui-sp-5)]">
                      <dt className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                        Based in
                      </dt>
                      <dd className="text-right text-[var(--ui-t-body)] text-[var(--ui-ink)]">
                        {site.locality}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-[var(--ui-s-4)] py-[var(--ui-sp-5)]">
                      <dt className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                        Degree
                      </dt>
                      <dd className="text-right text-[var(--ui-t-body)] text-[var(--ui-ink)]">
                        {profile.degree}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex items-center justify-between gap-[var(--ui-s-4)] pt-[var(--ui-s-5)]">
                    <a
                      href={`mailto:${site.email}`}
                      className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-link)] underline decoration-[var(--ui-link)]/40 underline-offset-4 transition-colors ease-blueprint hover:decoration-[var(--ui-link)]"
                    >
                      {site.email}
                    </a>
                    <div className="flex items-center gap-[var(--ui-sp-2)]">
                      {socials.map((s) => (
                        <a
                          key={s.label}
                          href={s.url}
                          {...externalLinkProps()}
                          aria-label={`${s.label} (opens in new tab)`}
                          className="inline-flex h-[var(--ui-control-h-md)] w-[var(--ui-control-h-md)] items-center justify-center rounded-[var(--ui-r-full)] text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:bg-[var(--ui-line-soft)] hover:text-[var(--ui-ink)]"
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
          </Container>
        </Section>

        {/* Capabilities — subtle band */}
        <Section surface="subtle">
          <Container>
            <Reveal>
              <div className="space-y-[var(--ui-s-8)]">
                <SectionHeader
                  eyebrow="What I work with"
                  title="Capabilities"
                  sub="Languages, frameworks and tools I use to build things."
                />
                <div className="mt-[var(--ui-s-6)] flex flex-wrap gap-[var(--ui-sp-3)]">
                  {skills.map((skill) => (
                    <Tag key={skill.name} className="px-[var(--ui-sp-3)] py-[var(--ui-sp-1)] text-[var(--ui-t-caption)]">
                      {skill.name}
                    </Tag>
                  ))}
                </div>
                <div className="mt-[var(--ui-s-6)] flex items-center gap-[var(--ui-s-4)] border-t border-[var(--ui-line)] pt-[var(--ui-s-4)]">
                  <span className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                    {skills.length} technologies
                  </span>
                  <NavLink
                    to="/capabilities"
                    viewTransition
                    className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:text-[var(--ui-ink)]"
                  >
                    Full detail →
                  </NavLink>
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>

        {/* Lab — white section */}
        {experiments.length > 0 ? (
          <Section surface="white">
            <Container>
              <Reveal>
                <div className="space-y-[var(--ui-s-8)]">
                  <SectionHeader
                    eyebrow="Lab"
                    title="Small experiments"
                    sub="A workspace for small experiments."
                  />
                  <div className="mt-[var(--ui-s-6)] grid gap-[var(--ui-s-6)] sm:grid-cols-2 lg:grid-cols-3">
                    {experiments.slice(0, 3).map((exp) => (
                      <Card key={exp.title} variant="boxed" padding="md">
                        <p className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                          {exp.date}
                        </p>
                        <p className="mt-[var(--ui-sp-3)] text-[var(--ui-t-body)] text-[var(--ui-ink)]">
                          {exp.title}
                        </p>
                        <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                          {exp.status}
                        </p>
                      </Card>
                    ))}
                  </div>
                  <div className="mt-[var(--ui-s-4)]">
                    <NavLink to="/lab" viewTransition className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:text-[var(--ui-ink)]">
                      View all →
                    </NavLink>
                  </div>
                </div>
              </Reveal>
            </Container>
          </Section>
        ) : null}

        {/* Journey — subtle band */}
        <Section surface="subtle">
          <Container>
            <Reveal>
              <div className="space-y-[var(--ui-s-8)]">
                <SectionHeader eyebrow="Journey" title="How I got here" />
                <div className="mt-[var(--ui-s-6)] space-y-[var(--ui-s-6)]">
                  {experiences.map((exp) => (
                    <div
                      key={exp.period}
                      className="grid gap-[var(--ui-sp-3)] border-l-[2px] border-l-[var(--ui-line)] pl-[var(--ui-s-4)] sm:grid-cols-[12rem_1fr] sm:gap-[var(--ui-s-5)]"
                    >
                      <p className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                        {exp.period}
                      </p>
                      <div>
                        <p className="text-[var(--ui-t-body-l)] text-[var(--ui-ink)]">
                          {"degree" in exp
                            ? exp.degree
                            : `${exp.role} — ${exp.organization}`}
                        </p>
                        <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                          {"institution" in exp
                            ? exp.institution
                            : exp.organization}
                        </p>
                        {exp.location ? (
                          <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                            {exp.location}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-[var(--ui-s-6)] flex items-center gap-[var(--ui-s-4)] border-t border-[var(--ui-line)] pt-[var(--ui-s-4)]">
                  <span className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                    {experiences.length} milestones
                  </span>
                  <NavLink
                    to="/experience"
                    viewTransition
                    className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)] transition-colors ease-blueprint hover:text-[var(--ui-ink)]"
                  >
                    Full timeline →
                  </NavLink>
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>
      </PageShell>
    </>
  );
}

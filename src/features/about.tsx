import { ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { Card } from "@/ui/card";
import { Container } from "@/ui/container";
import { PageShell } from "@/layout/page-shell";
import { Reveal } from "@/ui/reveal";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
import { Seo } from "@/layout/seo";
import { externalLinkProps } from "@/lib/links";
import { profile } from "@/content/profile";
import { socials } from "@/content/site";

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description={`${profile.fullName} — ${profile.roles.join(", ")}. Based in ${profile.location}.`}
        path="/about"
      />
      <PageShell>
        <Section surface="white">
          <Container width="reading">
            <section className="pb-[var(--ui-s-12)] pt-[var(--ui-s-5)] sm:pb-[var(--ui-s-16)] sm:pt-[var(--ui-s-6)]">
              <SectionHeader
                titleAs="h1"
                eyebrow="About / 02"
                title="About"
              />
            </section>
          </Container>
        </Section>

        <Reveal>
          <Section surface="subtle">
            <Container width="reading">
              <section className="grid gap-[var(--ui-s-8)] lg:grid-cols-[1fr_1.1fr] lg:gap-[var(--ui-s-10)]">
                <div>
                  <p className="eyebrow text-[var(--ui-link)]">Who I am</p>
                  <div className="mt-[var(--ui-s-4)] space-y-[var(--ui-s-4)]">
                    {profile.bio.map((paragraph, i) => (
                      <p key={i} className="max-w-[52ch] text-[var(--ui-t-body-l)] leading-[1.65] text-[var(--ui-ink-3)]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <aside className="h-fit rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-surface)] p-[var(--ui-s-5)] shadow-sm sm:p-[var(--ui-s-6)]">
                  <p className="eyebrow text-[var(--ui-link)]">Profile</p>
                  <dl className="mt-[var(--ui-s-5)] space-y-[var(--ui-s-4)]">
                    <div>
                      <dt className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">Role</dt>
                      <dd className="mt-[var(--ui-sp-1)] text-[var(--ui-t-body)] text-[var(--ui-ink)]">
                        {profile.roles.join(", ")}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                        Location
                      </dt>
                      <dd className="mt-[var(--ui-sp-1)] text-[var(--ui-t-body)] text-[var(--ui-ink)]">
                        {profile.location}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">Email</dt>
                      <dd className="mt-[var(--ui-sp-1)] text-[var(--ui-t-body)] text-[var(--ui-ink)]">
                        <a
                          href={`mailto:${profile.email}`}
                          className="underline decoration-[var(--ui-ink-3)] underline-offset-4 transition-colors ease-blueprint hover:text-[var(--ui-accent)] hover:decoration-[var(--ui-accent)]"
                        >
                          {profile.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">Degree</dt>
                      <dd className="mt-[var(--ui-sp-1)] text-[var(--ui-t-body)] text-[var(--ui-ink)]">
                        {profile.degree}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-[var(--ui-s-6)] border-t border-[var(--ui-line)] pt-[var(--ui-s-4)]">
                    <p className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">Elsewhere</p>
                    <ul className="mt-[var(--ui-s-3)] space-y-[var(--ui-s-2)]">
                      {socials.map((s) => (
                        <li key={s.label}>
                          <a
                            href={s.url}
                            {...externalLinkProps()}
                            className="group inline-flex items-center gap-[var(--ui-s-2)] text-[var(--ui-t-body)] text-[var(--ui-ink)] transition-colors ease-blueprint hover:text-[var(--ui-accent)]"
                          >
                            {s.label}
                            <ArrowUpRight
                              size={14}
                              aria-hidden="true"
                              className="text-[var(--ui-ink-3)] transition-colors ease-blueprint group-hover:text-[var(--ui-accent)]"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </section>
            </Container>
          </Section>
        </Reveal>

        <Reveal>
          <Section surface="white">
            <Container width="reading">
              <section className="py-[var(--ui-section-y)]">
                <SectionHeader
                  eyebrow="Philosophy"
                  title="How I think"
                />
                <div className="mt-[var(--ui-s-8)] grid gap-[var(--ui-s-6)] sm:grid-cols-2">
                  {profile.principles.map((p, i) => (
                    <Card
                      key={i}
                      variant="boxed"
                      padding="md"
                      className="transition ease-blueprint hover:border-[var(--ui-ink-3)] hover:shadow-sm"
                    >
                      <p className="font-display text-[var(--ui-t-title)] text-[var(--ui-ink)]">
                        {p.statement}
                      </p>
                      <p className="mt-[var(--ui-s-3)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                        from: {p.source}
                      </p>
                    </Card>
                  ))}
                </div>
              </section>
            </Container>
          </Section>
        </Reveal>

        <Reveal>
          <Section surface="subtle">
            <Container width="reading">
              <section className="flex flex-wrap gap-[var(--ui-s-4)] border-t border-[var(--ui-line)] py-[var(--ui-section-y)]">
                <Button asChild size="lg" variant="ghost">
                  <NavLink to="/experience">Experience</NavLink>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <NavLink to="/capabilities">Capabilities</NavLink>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <NavLink to="/contact">Contact</NavLink>
                </Button>
              </section>
            </Container>
          </Section>
        </Reveal>
      </PageShell>
    </>
  );
}

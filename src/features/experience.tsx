import { PageShell } from "@/layout/page-shell";
import { Reveal } from "@/ui/reveal";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
import { Card } from "@/ui/card";
import { Container } from "@/ui/container";
import { Seo } from "@/layout/seo";
import { externalLinkProps } from "@/lib/links";
import { experiences } from "@/content/experience";
import { certifications } from "@/content/certifications";

export default function ExperiencePage() {
  const work = experiences.filter((e) => e.kind === "work");
  const education = experiences.filter((e) => e.kind === "education");

  return (
    <>
      <Seo
        title="Experience"
        description="A timeline of work and education."
        path="/experience"
      />
      <PageShell>
        <Section surface="white">
          <Container width="reading">
            <section className="pb-[var(--ui-s-12)] pt-[var(--ui-s-5)] sm:pb-[var(--ui-s-16)] sm:pt-[var(--ui-s-6)]">
              <SectionHeader
                titleAs="h1"
                eyebrow="Timeline"
                title="Experience"
                sub="The path from problem-solver to builder — work and education."
              />
            </section>
          </Container>
        </Section>

        {work.length > 0 ? (
          <Reveal>
            <Section surface="subtle">
              <Container width="reading">
                <section className="py-[var(--ui-s-6)]">
                  <h2 className="eyebrow text-[var(--ui-link)]">Work</h2>
                  <div className="mt-[var(--ui-s-6)] space-y-[var(--ui-s-6)]">
                    {work.map((entry) => (
                      <div
                        key={entry.period ?? `${entry.role}-${entry.organization}`}
                        className="grid gap-[var(--ui-sp-3)] border-l-[2px] border-l-[var(--ui-line)] pl-[var(--ui-s-4)] sm:grid-cols-[12rem_1fr] sm:gap-[var(--ui-s-5)]"
                      >
                        <p className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                          {entry.period}
                        </p>
                        <div>
                          <p className="text-[var(--ui-t-body-l)] text-[var(--ui-ink)]">
                            {entry.role}
                          </p>
                          <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                            {entry.organization}
                          </p>
                          {entry.location ? (
                            <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                              {entry.location}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </Container>
            </Section>
          </Reveal>
        ) : null}

        <Reveal>
          <Section surface="white">
            <Container width="reading">
              <section className="py-[var(--ui-s-6)]">
                <h2 className="eyebrow text-[var(--ui-link)]">Education</h2>
                <div className="mt-[var(--ui-s-6)] space-y-[var(--ui-s-6)]">
                  {education.map((entry) => (
                    <div
                      key={entry.period}
                      className="grid gap-[var(--ui-sp-3)] border-l-[2px] border-l-[var(--ui-line)] pl-[var(--ui-s-4)] sm:grid-cols-[12rem_1fr] sm:gap-[var(--ui-s-5)]"
                    >
                      <p className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                        {entry.period}
                      </p>
                      <div>
                        <p className="text-[var(--ui-t-body-l)] text-[var(--ui-ink)]">
                          {entry.degree}
                        </p>
                        <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                          {entry.institution}
                        </p>
                        {entry.location ? (
                          <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                            {entry.location}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </Container>
          </Section>
        </Reveal>

        <Reveal>
          <Section surface="subtle">
            <Container width="reading">
              <section className="py-[var(--ui-s-6)]">
                <h2 className="eyebrow text-[var(--ui-link)]">Certifications</h2>
                <div className="mt-[var(--ui-s-6)] grid gap-[var(--ui-s-6)] sm:grid-cols-2 lg:grid-cols-3">
                  {certifications.map((cert) => (
                    <Card
                      key={cert.title}
                      variant="boxed"
                      padding="md"
                      className="group transition ease-blueprint hover:border-[var(--ui-ink-3)] hover:shadow-sm"
                    >
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          {...externalLinkProps()}
                          className="block"
                        >
                          {cert.media ? (
                            <div className="aspect-[4/3] overflow-hidden rounded-[var(--ui-r-md)] bg-[var(--ui-subtle)]">
                              <img
                                src={cert.media.src}
                                alt={cert.media.alt}
                                className="h-full w-full object-cover transition-transform ease-blueprint group-hover:scale-[1.02]"
                                loading="lazy"
                                decoding="async"
                                width={1600}
                                height={1200}
                              />
                            </div>
                          ) : null}
                          <div className="p-[var(--ui-s-5)]">
                            <p className="font-display text-[var(--ui-t-body-l)] text-[var(--ui-ink)]">
                              {cert.title}
                            </p>
                            {cert.issuer ? (
                              <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                                {cert.issuer}
                              </p>
                            ) : null}
                          </div>
                        </a>
                      ) : (
                        <>
                          {cert.media ? (
                            <div className="aspect-[4/3] overflow-hidden rounded-[var(--ui-r-md)] bg-[var(--ui-subtle)]">
                              <img
                                src={cert.media.src}
                                alt={cert.media.alt}
                                className="h-full w-full object-cover"
                                loading="lazy"
                                decoding="async"
                                width={1600}
                                height={1200}
                              />
                            </div>
                          ) : null}
                          <div className="p-[var(--ui-s-5)]">
                            <p className="font-display text-[var(--ui-t-body-l)] text-[var(--ui-ink)]">
                              {cert.title}
                            </p>
                            {cert.issuer ? (
                              <p className="mt-[var(--ui-sp-1)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                                {cert.issuer}
                              </p>
                            ) : null}
                          </div>
                        </>
                      )}
                    </Card>
                  ))}
                </div>
              </section>
            </Container>
          </Section>
        </Reveal>
      </PageShell>
    </>
  );
}

import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { Card } from "@/ui/card";
import { Container } from "@/ui/container";
import { PageShell } from "@/layout/page-shell";
import { Reveal } from "@/ui/reveal";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
import { Seo } from "@/layout/seo";
import { experiments } from "@/content/lab";

export default function LabPage() {
  return (
    <>
      <Seo
        title="Lab"
        description="Experiments and side quests."
        path="/lab"
      />
      <PageShell>
        <Section surface="white">
          <Container width="reading">
            <section className="pb-[var(--ui-s-12)] pt-[var(--ui-s-5)] sm:pb-[var(--ui-s-16)] sm:pt-[var(--ui-s-6)]">
              <SectionHeader
                titleAs="h1"
                eyebrow="Lab / 03"
                title="Lab"
                sub="Experiments and side quests."
              />
            </section>
          </Container>
        </Section>

        <Reveal>
          <section className="py-[var(--ui-s-6)]">
            {experiments.length === 0 ? (
              <Section surface="subtle">
                <div className="rounded-[var(--ui-r-md)] border border-[var(--ui-line)] bg-[var(--ui-subtle)] p-[var(--ui-s-8)] text-center">
                  <p className="font-mono text-[var(--ui-t-caption)] uppercase tracking-[var(--ui-tracking-widest)] text-[var(--ui-ink-3)]">
                    Lab / 00 entries
                  </p>
                  <p className="mx-auto mt-[var(--ui-s-3)] max-w-[44ch] text-[var(--ui-t-body-l)] leading-[1.65] text-[var(--ui-ink-3)]">
                    A workspace for small experiments — first one landing soon.
                  </p>
                  <div className="mt-[var(--ui-s-6)]">
                    <Button asChild size="lg" variant="ghost">
                      <NavLink to="/contact">Suggest an idea</NavLink>
                    </Button>
                  </div>
                </div>
              </Section>
            ) : (
              <Section surface="white">
                <div className="grid gap-[var(--ui-s-6)] sm:grid-cols-2 lg:grid-cols-3">
                  {experiments.map((exp) => (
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
              </Section>
            )}
          </section>
        </Reveal>
      </PageShell>
    </>
  );
}

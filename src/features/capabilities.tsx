import { NavLink } from "react-router";

import { PageShell } from "@/layout/page-shell";
import { Seo } from "@/layout/seo";
import { Reveal } from "@/ui/reveal";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
import { Container } from "@/ui/container";
import { Tag } from "@/ui/tag";
import { skills } from "@/content/skills";

const groupLabels: Record<string, string> = {
  language: "Languages & fundamentals",
  frontend: "Web & frontend",
  backend: "Backend & frameworks",
  database: "Databases",
  tool: "Tools",
  ai: "AI & agentic tools",
};

const groupOrder = ["language", "frontend", "backend", "database", "tool", "ai"];

export default function CapabilitiesPage() {
  const grouped = groupOrder
    .map((key) => ({
      key,
      label: groupLabels[key] ?? key,
      items: skills.filter((s) => s.group === key),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <Seo
        title="Capabilities"
        description="Languages, frameworks and tools I work with."
        path="/capabilities"
      />
      <PageShell>
        <Section surface="white">
          <Container width="reading">
            <section className="pb-[var(--ui-s-12)] pt-[var(--ui-s-5)] sm:pb-[var(--ui-s-16)] sm:pt-[var(--ui-s-6)]">
              <SectionHeader
                titleAs="h1"
                eyebrow="Stack"
                title="Capabilities"
                sub="Technologies and tools I work with."
              />
            </section>
          </Container>
        </Section>

        <Reveal>
          <Section surface="subtle">
            <Container width="reading">
              <div className="space-y-[var(--ui-s-8)]">
                {grouped.map((group) => (
                  <div key={group.key}>
                    <h2 className="eyebrow text-[var(--ui-link)]">{group.label}</h2>
                    <div className="mt-[var(--ui-s-3)] flex flex-wrap gap-[var(--ui-sp-3)]">
                      {group.items.map((skill) => (
                        <Tag key={skill.name}>{skill.name}</Tag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Container>
          </Section>
        </Reveal>

        <Reveal>
          <Section surface="white">
            <Container width="reading">
              <section className="mt-[var(--ui-s-8)] border-t border-[var(--ui-line)] py-[var(--ui-s-6)]">
                <p className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                  See the full education and credential records in{" "}
                  <NavLink
                    to="/experience"
                    className="underline decoration-[var(--ui-ink-3)] underline-offset-4 transition-colors ease-blueprint hover:text-[var(--ui-ink)] hover:decoration-[var(--ui-ink)]"
                  >
                    Experience
                  </NavLink>
                  .
                </p>
              </section>
            </Container>
          </Section>
        </Reveal>
      </PageShell>
    </>
  );
}

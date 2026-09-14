import { NavLink } from "react-router";

import { PageShell } from "@/layout/page-shell";
import { Seo } from "@/layout/seo";
import { Reveal } from "@/ui/reveal";
import { SectionHeading } from "@/ui/section-heading";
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
        <section className="pb-20 pt-8 sm:pb-28 sm:pt-10">
          <SectionHeading
            as="h1"
            eyebrow="Stack"
            title="Capabilities"
            description="Technologies and tools I work with."
          />
        </section>

        <Reveal>
          <div className="space-y-12">
            {grouped.map((group) => (
              <div key={group.key}>
                <h2 className="eyebrow text-accent">{group.label}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <Tag key={skill.name}>{skill.name}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <section className="mt-12 border-t border-ink-100 py-12">
            <p className="font-mono text-caption text-ink-500">
              See the full education and credential records in{" "}
              <NavLink
                to="/experience"
                className="underline decoration-ink-300 underline-offset-4 transition-colors ease-blueprint hover:text-ink-900 hover:decoration-ink-900"
              >
                Experience
              </NavLink>
              .
            </p>
          </section>
        </Reveal>
      </PageShell>
    </>
  );
}
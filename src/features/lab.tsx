import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { PageShell } from "@/layout/page-shell";
import { Reveal } from "@/ui/reveal";
import { SectionHeading } from "@/ui/section-heading";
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
        <section className="pb-20 pt-8 sm:pb-28 sm:pt-10">
          <SectionHeading
            as="h1"
            eyebrow="Lab / 03"
            title="Lab"
            description="Experiments and side quests."
          />
        </section>

        <Reveal>
          <section className="py-12">
            {experiments.length === 0 ? (
              <div className="rounded-md border border-ink-100 bg-paper-50 p-12 text-center">
                <p className="font-mono text-caption text-ink-500 uppercase tracking-wider">
                  Lab / 00 entries
                </p>
                <p className="mx-auto mt-3 max-w-[44ch] text-body-l text-ink-500">
                  A workspace for small experiments — first one landing soon.
                </p>
                <div className="mt-8">
                  <Button asChild size="lg" variant="ghost">
                    <NavLink to="/contact">Suggest an idea</NavLink>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {experiments.map((exp) => (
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
            )}
          </section>
        </Reveal>
      </PageShell>
    </>
  );
}
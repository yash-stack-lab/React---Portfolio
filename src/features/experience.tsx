import { PageShell } from "@/layout/page-shell";
import { Reveal } from "@/ui/reveal";
import { SectionHeading } from "@/ui/section-heading";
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
        <section className="pb-20 pt-8 sm:pb-28 sm:pt-10">
          <SectionHeading
            as="h1"
            eyebrow="Timeline"
            title="Experience"
            description="The path from problem-solver to builder — work and education."
          />
        </section>

        {work.length > 0 ? (
          <Reveal>
            <section className="py-12">
              <h2 className="eyebrow text-accent">Work</h2>
              <div className="mt-8 space-y-8">
                {work.map((entry) => (
                  <div
                    key={entry.period ?? `${entry.role}-${entry.organization}`}
                    className="grid gap-4 border-l-2 border-ink-100 pl-6 sm:grid-cols-[12rem_1fr]"
                  >
                    <p className="font-mono text-caption text-ink-500">
                      {entry.period}
                    </p>
                    <div>
                      <p className="text-body-l text-ink-900">{entry.role}</p>
                      <p className="mt-1 font-mono text-caption text-ink-500">
                        {entry.organization}
                      </p>
                      {entry.location ? (
                        <p className="mt-1 font-mono text-caption text-ink-500">
                          {entry.location}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        ) : null}

        <Reveal>
          <section className="py-12">
            <h2 className="eyebrow text-accent">Education</h2>
            <div className="mt-8 space-y-8">
              {education.map((entry) => (
                <div
                  key={entry.period}
                  className="grid gap-4 border-l-2 border-ink-100 pl-6 sm:grid-cols-[12rem_1fr]"
                >
                  <p className="font-mono text-caption text-ink-500">
                    {entry.period}
                  </p>
                  <div>
                    <p className="text-body-l text-ink-900">{entry.degree}</p>
                    <p className="mt-1 font-mono text-caption text-ink-500">
                      {entry.institution}
                    </p>
                    {entry.location ? (
                      <p className="mt-1 font-mono text-caption text-ink-500">
                        {entry.location}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="py-12">
            <h2 className="eyebrow text-accent">Certifications</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="group overflow-hidden rounded-lg border border-ink-100 bg-white shadow-1 transition ease-blueprint hover:border-ink-300 hover:shadow-2"
                >
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      {...externalLinkProps()}
                      className="block"
                    >
                      {cert.media ? (
                        <div className="aspect-[4/3] overflow-hidden bg-paper-100">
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
                      <div className="p-5">
                        <p className="font-display text-body-l text-ink-900">
                          {cert.title}
                        </p>
                        {cert.issuer ? (
                          <p className="mt-1 font-mono text-caption text-ink-500">
                            {cert.issuer}
                          </p>
                        ) : null}
                      </div>
                    </a>
                  ) : (
                    <>
                      {cert.media ? (
                        <div className="aspect-[4/3] overflow-hidden bg-paper-100">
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
                      <div className="p-5">
                        <p className="font-display text-body-l text-ink-900">
                          {cert.title}
                        </p>
                        {cert.issuer ? (
                          <p className="mt-1 font-mono text-caption text-ink-500">
                            {cert.issuer}
                          </p>
                        ) : null}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </PageShell>
    </>
  );
}
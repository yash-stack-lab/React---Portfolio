import { ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { PageShell } from "@/layout/page-shell";
import { Reveal } from "@/ui/reveal";
import { SectionHeading } from "@/ui/section-heading";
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
        <section className="pb-20 pt-8 sm:pb-28 sm:pt-10">
          <SectionHeading
            as="h1"
            eyebrow="About / 02"
            title="About"
          />
        </section>

        <Reveal>
          <section className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow text-accent">Who I am</p>
              <div className="mt-5 space-y-4">
                {profile.bio.map((paragraph, i) => (
                  <p key={i} className="max-w-[52ch] text-body-l text-ink-500">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <aside className="h-fit rounded-lg border border-ink-100 bg-surface p-6 shadow-1 sm:p-8">
              <p className="eyebrow text-accent">Profile</p>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="font-mono text-caption text-ink-500">Role</dt>
                  <dd className="mt-1 text-body text-ink-900">
                    {profile.roles.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-caption text-ink-500">
                    Location
                  </dt>
                  <dd className="mt-1 text-body text-ink-900">
                    {profile.location}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-caption text-ink-500">Email</dt>
                  <dd className="mt-1 text-body text-ink-900">
                    <a
                      href={`mailto:${profile.email}`}
                      className="underline decoration-ink-300 underline-offset-4 transition-colors ease-blueprint hover:text-accent hover:decoration-accent"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-caption text-ink-500">Degree</dt>
                  <dd className="mt-1 text-body text-ink-900">
                    {profile.degree}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-ink-100 pt-5">
                <p className="font-mono text-caption text-ink-500">Elsewhere</p>
                <ul className="mt-3 space-y-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        {...externalLinkProps()}
                        className="group inline-flex items-center gap-2 text-body text-ink-900 transition-colors ease-blueprint hover:text-accent"
                      >
                        {s.label}
                        <ArrowUpRight
                          size={14}
                          aria-hidden="true"
                          className="text-ink-500 transition-colors ease-blueprint group-hover:text-accent"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </section>
        </Reveal>

        <Reveal>
          <section className="py-24 sm:py-32">
            <SectionHeading
              eyebrow="Philosophy"
              title="How I think"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {profile.principles.map((p, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-ink-100 p-6 transition ease-blueprint hover:border-ink-300 hover:shadow-2"
                >
                  <p className="font-display text-title text-ink-900">
                    {p.statement}
                  </p>
                  <p className="mt-3 font-mono text-caption text-ink-500">
                    from: {p.source}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="flex flex-wrap gap-4 border-t border-ink-100 py-24 sm:py-32">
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
        </Reveal>
      </PageShell>
    </>
  );
}
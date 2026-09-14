import { ArrowUpRight } from "lucide-react";

import { PageShell } from "@/layout/page-shell";
import { SectionHeading } from "@/ui/section-heading";
import { Seo } from "@/layout/seo";
import { externalLinkProps } from "@/lib/links";
import { profile } from "@/content/profile";
import { site, socials } from "@/content/site";

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Open to collaborations and interesting problems."
        path="/contact"
      />
      <PageShell>
        <section className="space-y-12 pb-20 pt-8 sm:pb-28 sm:pt-10">
          <SectionHeading
            as="h1"
            eyebrow="Contact / 04"
            title="Get in touch"
            description="Open to collaborations and interesting problems."
          />
          <a
            href={`mailto:${site.email}`}
            className="inline-block font-display text-display-m text-accent underline decoration-accent/40 underline-offset-4 transition-colors ease-blueprint hover:decoration-accent"
          >
            {site.email}
          </a>
          <div className="space-y-3">
            <p className="eyebrow text-accent">Socials</p>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                {...externalLinkProps()}
                className="group inline-flex items-center gap-3"
              >
                <span className="text-body text-ink-900 transition-colors ease-blueprint group-hover:text-accent">
                  {s.label}
                </span>
                <span className="font-mono text-caption text-ink-500">
                  {s.url}
                </span>
                <ArrowUpRight
                  size={14}
                  className="text-ink-500 transition-colors ease-blueprint group-hover:text-accent"
                />
              </a>
            ))}
          </div>
          <div className="space-y-2 border-t border-ink-100 pt-8">
            <p className="eyebrow text-accent">Location</p>
            <p className="text-body text-ink-900">{profile.location}</p>
          </div>
        </section>
      </PageShell>
    </>
  );
}
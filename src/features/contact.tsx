import { ArrowUpRight } from "lucide-react";

import { Button } from "@/ui/button";
import { Container } from "@/ui/container";
import { Input } from "@/ui/input";
import { PageShell } from "@/layout/page-shell";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
import { Seo } from "@/layout/seo";
import { Textarea } from "@/ui/textarea";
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
        <Section surface="white">
          <Container width="reading">
            <section className="space-y-[var(--ui-s-8)] pb-[var(--ui-s-12)] pt-[var(--ui-s-5)] sm:pb-[var(--ui-s-16)] sm:pt-[var(--ui-s-6)]">
              <SectionHeader
                titleAs="h1"
                eyebrow="Contact / 04"
                title="Get in touch"
                sub="Open to collaborations and interesting problems."
              />
              <a
                href={`mailto:${site.email}`}
                className="inline-block font-display text-[var(--ui-t-headline-2)] text-[var(--ui-link)] underline decoration-[var(--ui-link)]/40 underline-offset-4 transition-colors ease-blueprint hover:decoration-[var(--ui-link)]"
              >
                {site.email}
              </a>
              <div className="space-y-[var(--ui-s-3)]">
                <p className="eyebrow text-[var(--ui-link)]">Socials</p>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    {...externalLinkProps()}
                    className="group inline-flex items-center gap-[var(--ui-s-3)]"
                  >
                    <span className="text-[var(--ui-t-body)] text-[var(--ui-ink)] transition-colors ease-blueprint group-hover:text-[var(--ui-accent)]">
                      {s.label}
                    </span>
                    <span className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)]">
                      {s.url}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="text-[var(--ui-ink-3)] transition-colors ease-blueprint group-hover:text-[var(--ui-accent)]"
                    />
                  </a>
                ))}
              </div>
              <div className="space-y-[var(--ui-sp-2)] border-t border-[var(--ui-line)] pt-[var(--ui-s-5)]">
                <p className="eyebrow text-[var(--ui-link)]">Location</p>
                <p className="text-[var(--ui-t-body)] text-[var(--ui-ink)]">{profile.location}</p>
              </div>
            </section>
          </Container>
        </Section>

        <Section surface="subtle">
          <Container width="reading">
            <section className="py-[var(--ui-section-y)] max-w-[52ch]">
              <form
                action={`mailto:${site.email}`}
                method="POST"
                encType="text/plain"
                className="space-y-[var(--ui-s-5)]"
              >
                <SectionHeader
                  eyebrow="Say hello"
                  title="Send a message"
                  sub="Drop a note and I will get back to you."
                  align="start"
                />
                <div className="grid gap-[var(--ui-s-4)] sm:grid-cols-2">
                  <div className="space-y-[var(--ui-sp-2)]">
                    <label className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)] uppercase tracking-[var(--ui-tracking-widest)]">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-[var(--ui-sp-2)]">
                    <label className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)] uppercase tracking-[var(--ui-tracking-widest)]">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-[var(--ui-sp-2)]">
                  <label className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-ink-3)] uppercase tracking-[var(--ui-tracking-widest)]">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="What are you working on?"
                    showCount={500}
                  />
                </div>
                <Button type="submit" variant="solid" size="lg">
                  Send message
                </Button>
              </form>
            </section>
          </Container>
        </Section>
      </PageShell>
    </>
  );
}

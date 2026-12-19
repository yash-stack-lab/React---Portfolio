import { ArrowUpRight } from "lucide-react";

import { Button } from "@/ui/button";
import { Container } from "@/ui/container";
import { Input } from "@/ui/input";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
import { Seo } from "@/layout/seo";
import { Textarea } from "@/ui/textarea";
import { Reveal } from "@/ui/reveal";
import { externalLinkProps } from "@/lib/links";
import { site, socials } from "@/content/site";

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Open to collaborations and interesting problems."
        path="/contact"
      />

      <Section surface="white">
        <Container width="reading">
          <Reveal>
            <div style={{ paddingTop: "var(--ui-s-6)" }}>
              <SectionHeader
                titleAs="h1"
                eyebrow="Contact"
                title="Get in touch"
                sub="Open to collaborations, roles, and interesting problems."
              />
              <div style={{ marginTop: "var(--ui-s-6)", display: "grid", gap: "var(--ui-s-4)" }}>
                <a
                  href={`mailto:${site.email}`}
                  style={{
                    display: "inline-block",
                    fontFamily: "var(--ui-font-display)",
                    fontSize: "var(--ui-t-headline-2)",
                    color: "var(--ui-link)",
                    textDecoration: "underline",
                    textUnderlineOffset: 4,
                  }}
                >
                  {site.email}
                </a>
                <div style={{ display: "flex", gap: "var(--ui-s-4)", flexWrap: "wrap" }}>
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      {...externalLinkProps()}
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ui-ink-2)", textDecoration: "none" }}
                    >
                      {s.label}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section surface="subtle">
        <Container width="reading">
          <Reveal>
            <SectionHeader
              eyebrow="Message"
              title="Send a note"
              sub="A short message is enough."
              align="start"
            />
            <form
              action={`mailto:${site.email}`}
              method="POST"
              encType="text/plain"
              style={{ marginTop: "var(--ui-s-6)", display: "grid", gap: "var(--ui-s-5)", maxWidth: 640 }}
            >
              <div style={{ display: "grid", gap: "var(--ui-s-4)", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                <label style={{ display: "grid", gap: 8 }}>
                  <span className="eyebrow" style={{ color: "var(--ui-ink-3)" }}>Name</span>
                  <Input id="name" name="name" required placeholder="Your name" />
                </label>
                <label style={{ display: "grid", gap: 8 }}>
                  <span className="eyebrow" style={{ color: "var(--ui-ink-3)" }}>Email</span>
                  <Input id="email" name="email" type="email" required placeholder="you@example.com" />
                </label>
              </div>
              <label style={{ display: "grid", gap: 8 }}>
                <span className="eyebrow" style={{ color: "var(--ui-ink-3)" }}>Message</span>
                <Textarea id="message" name="message" rows={5} required placeholder="What are you working on?" />
              </label>
              <div>
                <Button type="submit" variant="solid" size="lg">
                  Send message
                </Button>
              </div>
            </form>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

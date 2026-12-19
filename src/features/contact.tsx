import type { FormEvent } from "react";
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
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "website visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <Seo
        title="Contact"
        description="Open to collaborations and interesting problems."
        path="/contact"
      />

      <Section surface="white">
        <Container>
          <Reveal>
            <div
              style={{
                paddingTop: "clamp(1.5rem, 4vw, 3.5rem)",
                display: "grid",
                gap: "clamp(2rem, 4vw, 3.5rem)",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                alignItems: "start",
              }}
            >
              <div style={{ maxWidth: "40rem" }}>
                <p className="meta-label" style={{ margin: 0, color: "var(--ui-link)" }}>Contact</p>
                <h1
                  style={{
                    margin: "var(--ui-s-4) 0 0",
                    fontFamily: "var(--ui-font-display)",
                    fontSize: "var(--ui-t-display-2)",
                    lineHeight: "var(--ui-t-display-2-lh)",
                    letterSpacing: "-0.015em",
                    color: "var(--ui-ink)",
                  }}
                >
                  Get in touch
                </h1>
                <p
                  style={{
                    margin: "var(--ui-s-4) 0 0",
                    maxWidth: "34rem",
                    fontSize: "var(--ui-t-body-1)",
                    lineHeight: "var(--ui-t-body-1-lh)",
                    color: "var(--ui-ink-2)",
                  }}
                >
                  Open to collaborations, roles, and interesting problems. A short message is enough.
                </p>
              </div>

              <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-4)", display: "grid", gap: "var(--ui-s-4)" }}>
                <div>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    style={{
                      marginTop: "var(--ui-sp-2)",
                      display: "inline-block",
                      fontSize: "var(--ui-t-body-1)",
                      color: "var(--ui-link)",
                      textDecoration: "underline",
                      textUnderlineOffset: "4px",
                      wordBreak: "break-word",
                    }}
                  >
                    {site.email}
                  </a>
                </div>
                <div>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Elsewhere</p>
                  <div style={{ marginTop: "var(--ui-sp-3)", display: "flex", gap: "var(--ui-s-4)", flexWrap: "wrap" }}>
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        {...externalLinkProps()}
                        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ui-link)", textDecoration: "underline", textUnderlineOffset: "3px" }}
                      >
                        {s.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section surface="subtle">
        <Container>
          <Reveal>
            <div style={{ display: "grid", gap: "var(--ui-s-8)", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", alignItems: "start" }}>
              <div style={{ maxWidth: "30rem" }}>
                <SectionHeader
                  eyebrow="Message"
                  title="Send a note"
                  sub="I’ll get back to you by email."
                  titleAs="h2"
                  align="start"
                />
              </div>

              <form
                onSubmit={handleSubmit}
                style={{ display: "grid", gap: "var(--ui-s-5)", maxWidth: "40rem", width: "100%" }}
              >
                <div style={{ display: "grid", gap: "var(--ui-s-4)", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                  <label style={{ display: "grid", gap: 8 }}>
                    <span className="meta-label" style={{ color: "var(--ui-ink-3)" }}>Name</span>
                    <Input id="name" name="name" autoComplete="name" required placeholder="Your name" />
                  </label>
                  <label style={{ display: "grid", gap: 8 }}>
                    <span className="meta-label" style={{ color: "var(--ui-ink-3)" }}>Email</span>
                    <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
                  </label>
                </div>
                <label style={{ display: "grid", gap: 8 }}>
                  <span className="meta-label" style={{ color: "var(--ui-ink-3)" }}>Message</span>
                  <Textarea id="message" name="message" rows={6} required placeholder="What are you working on?" />
                </label>
                <div style={{ display: "grid", gap: "var(--ui-sp-3)", justifyItems: "start" }}>
                  <Button type="submit" variant="solid" size="lg">
                    Send message
                  </Button>
                  <p style={{ margin: 0, fontSize: "var(--ui-t-caption)", color: "var(--ui-ink-3)" }}>
                    This opens your email app with the message prefilled.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

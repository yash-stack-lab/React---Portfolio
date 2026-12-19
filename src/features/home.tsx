import { NavLink } from "react-router";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/ui/button";
import { Container } from "@/ui/container";
import { Reveal } from "@/ui/reveal";
import { Section } from "@/ui/section";
import { Seo } from "@/layout/seo";
import { absoluteUrl } from "@/lib/meta";
import { profile } from "@/content/profile";
import { site, socials } from "@/content/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  url: absoluteUrl("/"),
  image: absoluteUrl("/og-image.png"),
  description: profile.tagline,
  jobTitle: profile.roles[0],
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  email: `mailto:${profile.email}`,
  sameAs: socials.map((s) => s.url),
};

export default function HomePage() {
  return (
    <>
      <Seo description={profile.tagline} path="/" jsonLd={[personJsonLd]} />

      <Section surface="white">
        <Container>
          <Reveal>
            <div
              style={{
                paddingTop: "clamp(2rem, 5vw, 5rem)",
                paddingBottom: "clamp(1.5rem, 4vw, 3.5rem)",
                display: "grid",
                gap: "clamp(2rem, 4vw, 4rem)",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
                alignItems: "end",
              }}
            >
              <div style={{ maxWidth: "48rem" }}>
                <p className="meta-label" style={{ color: "var(--ui-link)", margin: 0 }}>
                  {profile.roles.join(" · ")}
                </p>
                <h1
                  style={{
                    margin: "var(--ui-s-4) 0 0",
                    fontFamily: "var(--ui-font-display)",
                    fontSize: "var(--ui-t-display-1)",
                    lineHeight: "var(--ui-t-display-1-lh)",
                    letterSpacing: "-0.02em",
                    color: "var(--ui-ink)",
                    maxWidth: "10ch",
                  }}
                >
                  {profile.name}
                </h1>
                <p
                  style={{
                    margin: "var(--ui-s-5) 0 0",
                    maxWidth: "40rem",
                    fontSize: "var(--ui-t-body-1)",
                    lineHeight: "var(--ui-t-body-1-lh)",
                    color: "var(--ui-ink-2)",
                  }}
                >
                  {profile.tagline}
                </p>
                <div
                  style={{
                    marginTop: "var(--ui-s-8)",
                    display: "flex",
                    gap: "var(--ui-sp-5)",
                    flexWrap: "wrap",
                    alignItems: "center",
                  }}
                >
                  <Button asChild variant="solid" size="lg">
                    <NavLink to="/contact" prefetch="intent" viewTransition>
                      Get in touch
                    </NavLink>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <NavLink to="/about" prefetch="intent" viewTransition>
                      About me
                    </NavLink>
                  </Button>
                </div>
              </div>

              <div
                style={{
                  borderTop: "1px solid var(--ui-line)",
                  paddingTop: "var(--ui-s-5)",
                  display: "grid",
                  gap: "var(--ui-s-5)",
                  maxWidth: "28rem",
                  justifySelf: "stretch",
                }}
                aria-label="Quick details"
              >
                <div>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Based in</p>
                  <p style={{ margin: "var(--ui-sp-2) 0 0", color: "var(--ui-ink)", fontSize: "var(--ui-t-body-2)" }}>
                    {profile.location}
                  </p>
                </div>
                <div>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Currently</p>
                  <p style={{ margin: "var(--ui-sp-2) 0 0", color: "var(--ui-ink)", fontSize: "var(--ui-t-body-2)" }}>
                    Software Engineer at Cybage
                  </p>
                </div>
                <div>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Focus</p>
                  <p style={{ margin: "var(--ui-sp-2) 0 0", color: "var(--ui-ink)", fontSize: "var(--ui-t-body-2)" }}>
                    Building web applications end-to-end
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section surface="subtle">
        <Container>
          <Reveal delay={80}>
            <div
              style={{
                display: "grid",
                gap: "var(--ui-s-8)",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
                alignItems: "start",
              }}
            >
              <div style={{ maxWidth: "34rem" }}>
                <p className="meta-label" style={{ margin: 0, color: "var(--ui-link)" }}>At a glance</p>
                <h2
                  style={{
                    margin: "var(--ui-s-4) 0 0",
                    fontFamily: "var(--ui-font-display)",
                    fontSize: "var(--ui-t-display-2)",
                    lineHeight: "var(--ui-t-display-2-lh)",
                    letterSpacing: "-0.015em",
                    color: "var(--ui-ink)",
                  }}
                >
                  Practical engineering, thoughtfully delivered.
                </h2>
                <p
                  style={{
                    margin: "var(--ui-s-4) 0 0",
                    maxWidth: "38rem",
                    fontSize: "var(--ui-t-body-1)",
                    lineHeight: "var(--ui-t-body-1-lh)",
                    color: "var(--ui-ink-2)",
                  }}
                >
                  I focus on clear problem-solving, reliable implementation, and steady improvement from idea to shipped product.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "var(--ui-s-5)",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                }}
              >
                <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)" }}>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Experience</p>
                  <p style={{ margin: "var(--ui-sp-2) 0 0", color: "var(--ui-ink)", fontSize: "var(--ui-t-body-2)" }}>
                    Software engineering in product and web contexts
                  </p>
                </div>
                <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)" }}>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Approach</p>
                  <p style={{ margin: "var(--ui-sp-2) 0 0", color: "var(--ui-ink)", fontSize: "var(--ui-t-body-2)" }}>
                    Detail-oriented, collaborative, and grounded in fundamentals
                  </p>
                </div>
                <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)" }}>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Contact</p>
                  <a
                    href={`mailto:${site.email}`}
                    style={{
                      marginTop: "var(--ui-sp-2)",
                      display: "inline-block",
                      color: "var(--ui-link)",
                      fontSize: "var(--ui-t-body-2)",
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    }}
                  >
                    {site.email}
                  </a>
                </div>
                <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)" }}>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Elsewhere</p>
                  <div style={{ marginTop: "var(--ui-sp-2)", display: "flex", gap: "var(--ui-s-4)", flexWrap: "wrap" }}>
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--ui-link)", fontSize: "var(--ui-t-body-2)", textDecoration: "underline", textUnderlineOffset: "3px" }}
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
    </>
  );
}


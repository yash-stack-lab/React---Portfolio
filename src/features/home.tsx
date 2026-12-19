import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { Container } from "@/ui/container";
import { Reveal } from "@/ui/reveal";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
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
      <Seo
        description={profile.tagline}
        path="/"
        jsonLd={[personJsonLd]}
      />

      <Section surface="white">
        <Container width="reading">
          <Reveal>
            <div style={{ paddingTop: "var(--ui-s-8)", paddingBottom: "var(--ui-s-6)" }}>
              <p className="eyebrow" style={{ color: "var(--ui-link)", margin: 0 }}>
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
                }}
              >
                {profile.name}
              </h1>
              <p
                style={{
                  margin: "var(--ui-s-4) 0 0",
                  maxWidth: "42ch",
                  fontSize: "var(--ui-t-body-1)",
                  lineHeight: "var(--ui-t-body-1-lh)",
                  color: "var(--ui-ink-3)",
                }}
              >
                {profile.tagline}
              </p>
              <div style={{ marginTop: "var(--ui-s-6)", display: "flex", gap: "var(--ui-sp-5)", flexWrap: "wrap" }}>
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
          </Reveal>
        </Container>
      </Section>

      <Section surface="subtle">
        <Container width="reading">
          <Reveal delay={80}>
            <SectionHeader
              eyebrow="Currently"
              title="Building software with care"
              sub={`Software Engineer at Cybage, based in ${site.locality}.`}
            />
            <div
              style={{
                marginTop: "var(--ui-s-6)",
                display: "grid",
                gap: "var(--ui-s-4)",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              }}
            >
              <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)" }}>
                <p className="eyebrow" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Focus</p>
                <p style={{ margin: "var(--ui-sp-2) 0 0", color: "var(--ui-ink)", fontSize: "var(--ui-t-body-2)" }}>
                  Web applications, end-to-end
                </p>
              </div>
              <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)" }}>
                <p className="eyebrow" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Location</p>
                <p style={{ margin: "var(--ui-sp-2) 0 0", color: "var(--ui-ink)", fontSize: "var(--ui-t-body-2)" }}>
                  {profile.location}
                </p>
              </div>
              <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)" }}>
                <p className="eyebrow" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Contact</p>
                <a
                  href={`mailto:${site.email}`}
                  style={{ marginTop: "var(--ui-sp-2)", display: "inline-block", color: "var(--ui-link)", fontSize: "var(--ui-t-body-2)" }}
                >
                  {site.email}
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

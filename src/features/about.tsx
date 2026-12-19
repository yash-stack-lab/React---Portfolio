import { ArrowUpRight } from "lucide-react";

import { Card } from "@/ui/card";
import { Container } from "@/ui/container";
import { Reveal } from "@/ui/reveal";
import { Section } from "@/ui/section";
import { SectionHeader } from "@/ui/section-header";
import { Tag } from "@/ui/tag";
import { Seo } from "@/layout/seo";
import { externalLinkProps } from "@/lib/links";
import { certifications } from "@/content/certifications";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { socials } from "@/content/site";

const groupLabels: Record<string, string> = {
  language: "Languages & fundamentals",
  frontend: "Web & frontend",
  backend: "Backend & frameworks",
  database: "Databases",
  tool: "Tools",
  ai: "AI & agentic tools",
};
const groupOrder = ["language", "frontend", "backend", "database", "tool", "ai"];

export default function AboutPage() {
  const work = experiences.filter((e) => e.kind === "work");
  const education = experiences.filter((e) => e.kind === "education");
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
        title="About"
        description={`${profile.fullName} - ${profile.roles.join(", ")}. Based in ${profile.location}.`}
        path="/about"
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
              <div style={{ maxWidth: "44rem" }}>
                <p className="meta-label" style={{ margin: 0, color: "var(--ui-link)" }}>
                  About
                </p>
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
                  A bit about me
                </h1>
                <p
                  style={{
                    margin: "var(--ui-s-4) 0 0",
                    maxWidth: "38rem",
                    fontSize: "var(--ui-t-body-1)",
                    lineHeight: "var(--ui-t-body-1-lh)",
                    color: "var(--ui-ink-2)",
                  }}
                >
                  {profile.tagline}
                </p>
              </div>

              <div style={{ display: "grid", gap: "var(--ui-s-4)", maxWidth: "42rem" }}>
                {profile.bio.map((paragraph, i) => (
                  <p
                    key={i}
                    style={{
                      margin: 0,
                      fontSize: "var(--ui-t-body-2)",
                      lineHeight: "var(--ui-t-body-1-lh)",
                      color: "var(--ui-ink-2)",
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section surface="subtle">
        <Container>
          <Reveal>
            <SectionHeader eyebrow="At a glance" title="Details" titleAs="h2" />
            <div
              style={{
                marginTop: "var(--ui-s-6)",
                display: "grid",
                gap: "var(--ui-s-6)",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              }}
            >
              <Detail label="Role" value={profile.roles.join(", ")} />
              <Detail label="Location" value={profile.location} />
              <Detail label="Degree" value={profile.degree} />
              <div>
                <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Elsewhere</p>
                <div style={{ marginTop: "var(--ui-sp-3)", display: "flex", gap: "var(--ui-s-4)", flexWrap: "wrap" }}>
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      {...externalLinkProps()}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        color: "var(--ui-link)",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                      }}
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

      <Section surface="white">
        <Container>
          <Reveal>
            <SectionHeader
              eyebrow="Capabilities"
              title="What I work with"
              sub="Tools and technologies I use regularly."
              titleAs="h2"
            />
            <div style={{ marginTop: "var(--ui-s-8)", display: "grid", gap: "var(--ui-s-6)" }}>
              {grouped.map((group) => (
                <div
                  key={group.key}
                  style={{
                    display: "grid",
                    gap: "var(--ui-s-2) var(--ui-s-6)",
                    gridTemplateColumns: "minmax(0, 1fr)",
                    alignItems: "start",
                    borderTop: "1px solid var(--ui-line)",
                    paddingTop: "var(--ui-s-4)",
                  }}
                >
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>{group.label}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--ui-sp-3)" }}>
                    {group.items.map((skill) => (
                      <Tag key={skill.name} label={skill.name} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section surface="subtle">
        <Container>
          <Reveal>
            <SectionHeader eyebrow="Journey" title="Experience & education" titleAs="h2" />
            <div style={{ marginTop: "var(--ui-s-8)", display: "grid", gap: "var(--ui-s-8)" }}>
              {work.length > 0 ? (
                <div>
                  <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Work</p>
                  <div style={{ marginTop: "var(--ui-s-4)", display: "grid", gap: "var(--ui-s-4)" }}>
                    {work.map((entry) => (
                      <TimelineRow
                        key={`${entry.role}-${entry.period}`}
                        period={entry.period}
                        title={entry.role}
                        subtitle={entry.organization}
                        meta={entry.location}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              <div>
                <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>Education</p>
                <div style={{ marginTop: "var(--ui-s-4)", display: "grid", gap: "var(--ui-s-4)" }}>
                  {education.map((entry) => (
                    <TimelineRow
                      key={entry.period}
                      period={entry.period}
                      title={entry.degree}
                      subtitle={entry.institution}
                      meta={entry.location}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {certifications.length > 0 ? (
        <Section surface="white">
          <Container>
            <Reveal>
              <SectionHeader eyebrow="Certifications" title="Selected certifications" titleAs="h2" />
              <div
                style={{
                  marginTop: "var(--ui-s-8)",
                  display: "grid",
                  gap: "var(--ui-s-5)",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                }}
              >
                {certifications.map((cert) => (
                  <Card key={cert.title} variant="boxed" padding="md">
                    {cert.media ? (
                      <div
                        style={{
                          aspectRatio: "4 / 3",
                          overflow: "hidden",
                          borderRadius: "var(--ui-r-sm)",
                          background: "var(--ui-subtle)",
                          marginBottom: "var(--ui-s-4)",
                        }}
                      >
                        <img
                          src={cert.media.src}
                          alt={cert.media.alt}
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                          loading="lazy"
                          decoding="async"
                          width={1600}
                          height={1200}
                        />
                      </div>
                    ) : null}
                    <p style={{ margin: 0, fontSize: "var(--ui-t-body-2)", color: "var(--ui-ink)", fontWeight: 500 }}>
                      {cert.title}
                    </p>
                    {cert.issuer ? (
                      <p style={{ margin: "var(--ui-sp-1) 0 0", fontSize: "var(--ui-t-caption)", color: "var(--ui-ink-3)" }}>
                        {cert.issuer}
                      </p>
                    ) : null}
                  </Card>
                ))}
              </div>
            </Reveal>
          </Container>
        </Section>
      ) : null}
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)" }}>
      <p className="meta-label" style={{ margin: 0, color: "var(--ui-ink-3)" }}>{label}</p>
      <p style={{ margin: "var(--ui-sp-3) 0 0", color: "var(--ui-ink)", fontSize: "var(--ui-t-body-2)", lineHeight: "var(--ui-t-body-2-lh)" }}>{value}</p>
    </div>
  );
}

function TimelineRow({
  period,
  title,
  subtitle,
  meta,
}: {
  period: string | undefined;
  title: string | undefined;
  subtitle: string | undefined;
  meta?: string | undefined;
}) {
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--ui-sp-2) var(--ui-s-4)",
        gridTemplateColumns: "minmax(96px, 10rem) minmax(0, 1fr)",
        alignItems: "start",
        borderTop: "1px solid var(--ui-line)",
        paddingTop: "var(--ui-s-3)",
      }}
    >
      <p style={{ margin: 0, fontFamily: "var(--ui-font-mono)", fontSize: "var(--ui-t-caption)", color: "var(--ui-ink-3)" }}>
        {period}
      </p>
      <div>
        <p style={{ margin: 0, fontSize: "var(--ui-t-body-2)", color: "var(--ui-ink)", fontWeight: 500, lineHeight: "1.4" }}>{title}</p>
        <p style={{ margin: "var(--ui-sp-1) 0 0", fontSize: "var(--ui-t-body-3)", color: "var(--ui-ink-2)" }}>{subtitle}</p>
        {meta ? <p style={{ margin: "var(--ui-sp-1) 0 0", fontSize: "var(--ui-t-caption)", color: "var(--ui-ink-3)" }}>{meta}</p> : null}
      </div>
    </div>
  );
}

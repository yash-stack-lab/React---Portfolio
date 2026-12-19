import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { Container } from "@/ui/container";
import { Section } from "@/ui/section";
import { Seo } from "@/layout/seo";

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Not found" />
      <Section surface="white">
        <Container>
          <div
            style={{
              paddingBlock: "clamp(3rem, 8vw, 8rem)",
              maxWidth: "42rem",
            }}
          >
            <p className="meta-label" style={{ margin: 0, color: "var(--ui-link)" }}>
              Error 404
            </p>
            <h1
              style={{
                margin: "var(--ui-s-4) 0 0",
                fontFamily: "var(--ui-font-display)",
                fontSize: "var(--ui-t-display-2)",
                lineHeight: "1.08",
                letterSpacing: "-0.015em",
                color: "var(--ui-ink)",
              }}
            >
              This page wandered off.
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
              The link may be broken, or the page may have moved.
            </p>
            <div style={{ marginTop: "var(--ui-s-8)" }}>
              <Button asChild variant="solid" size="lg">
                <NavLink to="/" viewTransition>
                  Back home
                </NavLink>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

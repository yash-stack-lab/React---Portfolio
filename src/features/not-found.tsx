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
        <Container width="reading">
          <section className="py-[var(--ui-s-16)] text-center">
            <div className="mx-auto max-w-[52ch] space-y-[var(--ui-s-6)]">
              <p className="eyebrow text-[var(--ui-link)]">Error 404</p>
              <h1 className="font-display text-[var(--ui-t-display-1)] leading-[102%] tracking-tight text-[var(--ui-ink)]">
                This page wandered off.
              </h1>
              <p className="mt-[var(--ui-sp-4)] text-[var(--ui-t-body-l)] leading-[1.65] text-[var(--ui-ink-3)]">
                The link may be broken, or the page moved.
              </p>
              <Button asChild variant="solid">
                <NavLink to="/">Back home</NavLink>
              </Button>
            </div>
          </section>
        </Container>
      </Section>
    </>
  );
}

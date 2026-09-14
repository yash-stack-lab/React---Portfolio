import { NavLink } from "react-router";

import { Button } from "@/ui/button";
import { Seo } from "@/layout/seo";

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Not found" />
      <section className="py-32 text-center">
        <div className="mx-auto max-w-[52ch] space-y-6">
          <p className="eyebrow text-accent">Error 404</p>
          <h1 className="font-display text-display-xl text-ink-900">
            This page wandered off.
          </h1>
          <p className="text-body-l text-ink-500">
            The link may be broken, or the page moved.
          </p>
          <Button asChild variant="primary">
            <NavLink to="/">Back home</NavLink>
          </Button>
        </div>
      </section>
    </>
  );
}
import { Link, useSearchParams } from "react-router";

import { cn } from "@/lib/cn";
import { domainLabel } from "@/lib/projects";

/**
 * Work-index category filter (project-showcase §10).
 *
 * Mono chip row: `All` + one chip per real domain. Filter state lives in the
 * URL (`/work?cat=productivity`) so it is shareable and back-button safe.
 * The chip row hides itself while ≤4 projects exist — the page owning this
 * component decides when to mount it (activation rule: 5+ projects).
 */
export function FilterBar({ domains }: { domains: string[] }) {
  const [searchParams] = useSearchParams();
  const current = searchParams.get("cat");

  const chip = (active: boolean) =>
    cn(
      "inline-flex items-center rounded-sm border px-3 py-1.5 font-mono text-caption lowercase transition-colors duration-150 ease-blueprint",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      active
        ? "border-ink-900 bg-ink-900 text-paper-50"
        : "border-ink-100 bg-transparent text-ink-500 hover:border-ink-500 hover:text-ink-900",
    );

  return (
    <nav aria-label="Filter projects by category" className="mt-10">
      <div className="flex flex-wrap gap-2">
        <Link
          to="/work"
          aria-current={current === null || current === "all" ? "true" : undefined}
          className={chip(current === null || current === "all")}
        >
          All
        </Link>
        {domains.map((domain) => (
          <Link
            key={domain}
            to={`/work?cat=${domain}`}
            aria-current={current === domain ? "true" : undefined}
            className={chip(current === domain)}
          >
            {domainLabel(domain)}
          </Link>
        ))}
      </div>
    </nav>
  );
}
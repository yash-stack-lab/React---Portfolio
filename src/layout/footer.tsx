import { NavLink } from "react-router";
import { ArrowUpRight } from "lucide-react";

import { NAV_ITEMS } from "@/layout/nav-items";
import { externalLinkProps } from "@/lib/links";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { site, socials } from "@/content/site";

const footerLinkClass =
  "inline-flex items-baseline gap-[var(--ui-sp-2)] text-[var(--ui-t-body-s)] text-[var(--ui-white)] transition-colors ease-blueprint hover:text-[var(--ui-accent-contrast-strong)] dark:text-[var(--ui-ink-1000)]";

export function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <footer className="border-t border-transparent bg-[var(--ui-primary)] text-[var(--ui-white)] dark:border-[var(--ui-line)] dark:bg-[var(--ui-surface)] dark:text-[var(--ui-ink)]">
      <div className="mx-auto w-full max-w-[var(--ui-page-max)] px-[var(--ui-page-inset)] py-[var(--ui-s-12)] sm:px-[var(--ui-s-10)] sm:py-[var(--ui-s-16)]">
        <div className="grid gap-[var(--ui-s-8)] sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-label="Footer">
            <p className="eyebrow text-[var(--ui-muted-on-ink)]">Sitemap</p>
            <ul className="mt-[var(--ui-s-4)] space-y-[var(--ui-s-2)]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <NavLink to={item.href} className={footerLinkClass}>
                    <span className="font-mono text-[var(--ui-t-caption)] text-[var(--ui-muted-on-ink)] transition-colors ease-blueprint">
                      {item.index}
                    </span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink to="/experience" className={footerLinkClass}>
                  Experience
                </NavLink>
              </li>
              <li>
                <NavLink to="/capabilities" className={footerLinkClass}>
                  Capabilities
                </NavLink>
              </li>
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-[var(--ui-muted-on-ink)]">Connect</p>
            <ul className="mt-[var(--ui-s-4)] space-y-[var(--ui-s-2)]">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    {...externalLinkProps()}
                    className="group inline-flex items-center gap-[var(--ui-sp-2)] text-[var(--ui-t-body-s)] text-[var(--ui-white)] transition-colors ease-blueprint hover:text-[var(--ui-accent-contrast-strong)] dark:text-[var(--ui-ink-1000)]"
                  >
                    {s.label}
                    <ArrowUpRight
                      size={14}
                      className={cn(
                        "text-[var(--ui-muted-on-ink)] transition-colors ease-blueprint",
                        "group-hover:text-[var(--ui-accent-contrast-strong)]",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[var(--ui-muted-on-ink)]">Direct</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-[var(--ui-s-4)] inline-block font-display text-[var(--ui-t-title)] text-[var(--ui-white)] underline decoration-[var(--ui-white)]/40 underline-offset-4 transition-colors ease-blueprint hover:decoration-[var(--ui-white)] dark:text-[var(--ui-ink)] dark:decoration-[var(--ui-ink)]/40 dark:hover:decoration-[var(--ui-ink)]"
            >
              {site.email}
            </a>
          </div>
        </div>
        <div className="mt-[var(--ui-s-8)] flex flex-col justify-between gap-[var(--ui-s-4)] border-t border-[var(--ui-white)]/15 pt-[var(--ui-s-5)] font-mono text-[var(--ui-t-caption)] text-[var(--ui-muted-on-ink)] sm:flex-row dark:border-[var(--ui-line)]">
          <p>
            © {new Date().getFullYear()} · {site.locality}
          </p>
          <div className="flex flex-wrap items-center gap-x-[var(--ui-s-4)] gap-y-[var(--ui-sp-1)]">
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? "auto" : "smooth",
                })
              }
              className="transition-colors ease-blueprint hover:text-[var(--ui-accent-contrast-strong)]"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

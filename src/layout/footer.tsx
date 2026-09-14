import { NavLink } from "react-router";
import { ArrowUpRight } from "lucide-react";

import { NAV_ITEMS } from "@/layout/nav-items";
import { externalLinkProps } from "@/lib/links";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { site, socials } from "@/content/site";
import { projects } from "@/content/projects";

const footerLinkClass =
  "inline-flex items-baseline gap-2 text-body-s text-paper-50 transition-colors ease-blueprint hover:text-accent-contrast dark:text-ink-1000";

export function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <footer className="border-t border-transparent bg-ink-900 text-paper-50 dark:border-hairline dark:bg-surface dark:text-ink-1000">
      <div className="mx-auto w-full max-w-[75rem] px-5 py-16 sm:px-10 sm:py-24">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer">
            <p className="eyebrow text-muted-on-ink">Sitemap</p>
            <ul className="mt-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <NavLink to={item.href} className={footerLinkClass}>
                    <span className="font-mono text-caption text-muted-on-ink transition-colors ease-blueprint">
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
            <p className="eyebrow text-muted-on-ink">Projects</p>
            <ul className="mt-4 space-y-2">
              {projects.map((project) => (
                <li key={project.slug}>
                  <NavLink
                    to={`/work/${project.slug}`}
                    prefetch="intent"
                    className={footerLinkClass}
                  >
                    {project.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-muted-on-ink">Connect</p>
            <ul className="mt-4 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    {...externalLinkProps()}
                    className="group inline-flex items-center gap-2 text-body-s text-paper-50 transition-colors ease-blueprint hover:text-accent-contrast dark:text-ink-1000"
                  >
                    {s.label}
                    <ArrowUpRight
                      size={14}
                      className={cn(
                        "text-muted-on-ink transition-colors ease-blueprint",
                        "group-hover:text-accent-contrast",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-muted-on-ink">Direct</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block font-display text-title text-paper-50 underline decoration-paper-50/40 underline-offset-4 transition-colors ease-blueprint hover:decoration-paper-50 dark:text-ink-1000 dark:decoration-ink-1000/40 dark:hover:decoration-ink-1000"
            >
              {site.email}
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-paper-50/15 pt-6 font-mono text-caption text-muted-on-ink sm:flex-row dark:border-hairline">
          <p>
            © {new Date().getFullYear()} · {site.locality}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? "auto" : "smooth",
                })
              }
              className="transition-colors ease-blueprint hover:text-accent-contrast"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
import { Link, useLocation } from "react-router";

import { Container } from "@/ui/container";
import { getBreadcrumbTrail } from "@/lib/breadcrumbs";

const linkClass =
  "text-ink-500 transition-colors ease-blueprint hover:text-ink-900";

/**
 * Breadcrumb — rendered once from the app layout. Derives its trail from the
 * current pathname (see `getBreadcrumbTrail`), so pages need no wiring.
 * Renders nothing on the home route and on unknown routes.
 */
export function Breadcrumb() {
  const { pathname } = useLocation();
  const trail = getBreadcrumbTrail(pathname);
  if (trail.length === 0) return null;

  const lastIndex = trail.length - 1;

  return (
    <Container className="pt-8">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-caption">
          {trail.map((crumb, index) => {
            const isCurrent = index === lastIndex;
            return (
              <li
                key={`${crumb.label}-${index}`}
                className="flex items-center gap-x-2"
              >
                {isCurrent ? (
                  <span aria-current="page" className="text-ink-700">
                    {crumb.label}
                  </span>
                ) : (
                  <Link to={crumb.href ?? "/"} className={linkClass}>
                    {crumb.label}
                  </Link>
                )}
                {isCurrent ? null : (
                  <span aria-hidden="true" className="text-ink-300">
                    —
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </Container>
  );
}

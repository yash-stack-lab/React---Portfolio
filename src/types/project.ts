import type { CaseStudySection } from './case-study';
import type { ProjectCategory } from './category';
import type { KnownOrString } from './common';
import type { ProjectLink } from './project-link';
import type { ProjectMedia } from './project-media';
import type { Technology } from './technology';

/**
 * Lifecycle state of a project. Absent `status` == no status badge shown.
 * `'maintained'`/`'archived'` reflect whether the owner still keeps a
 * project running — these are owner assertions, never derived.
 */
export type ProjectStatus = KnownOrString<
  'concept' | 'in-progress' | 'launched' | 'maintained' | 'archived'
>;

/**
 * The single content record for one project.
 *
 * **Contract:** only `slug`, `title`, `category` and `summary` are required
 * (the verbatim core that exists on the source site for all three projects).
 * Everything else is optional and **presence-driven**: an absent field is
 * simply not rendered. `exactOptionalPropertyTypes` (see react-architecture
 * §5) makes "undefined" an illegal way to express "absent".
 *
 * Content files are authored with `satisfies Project` so any drift from
 * this shape fails compilation.
 */
export interface Project {
  /** URL slug for the `/work/:slug` route. Unique site-wide. */
  slug: string;
  /** Display title, verbatim from source (e.g. "Herb House"). */
  title: string;
  /** Scope (verbatim) + zero-or-more domains. */
  category: ProjectCategory;
  /** One-line summary, verbatim from source. Doubles as meta description. */
  summary: string;

  /** At most ONE project site-wide may be `featured` (enforced by tests). */
  featured?: boolean;
  /** Lifecycle badge; renders only when present. */
  status?: ProjectStatus;
  /** First shown year or period label (e.g. "2021"). */
  year?: string;

  /** Hero media used on the project card and case-study header. */
  hero?: ProjectMedia;
  /** All technologies associated with the project (multiple supported). */
  technologies?: Technology[];
  /** All links — source repositories, live demos, docs (multiple supported). */
  links?: ProjectLink[];

  /** Explicit card/timeline ordering; otherwise data-file order is used. */
  order?: number;

  /**
   * The case-study body: an ordered list of typed sections. Absent == the
   * project renders WITHOUT a case-study page — it still gets a valid card,
   * GitHub link, and metadata.
   */
  sections?: CaseStudySection[];
}
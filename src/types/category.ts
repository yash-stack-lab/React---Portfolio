import type { KnownOrString } from './common';

/**
 * Verbose scope label, preserved **verbatim** from the source site
 * (`index.html`): "Mini Project", "Personal Project".
 * Rendered as-is; never reworded.
 */
export type ProjectScope = KnownOrString<'Mini Project' | 'Personal Project'>;

/**
 * Product-domain category. The current values are **derived** from the
 * existing one-line project descriptions and must be confirmed by the
 * owner before they are used in filtering/grouping:
 *   - Herb House → 'marketplace'   (a marketplace for nurseries/ayurvedic stores)
 *   - Notey      → 'productivity'  (multi-user note sharing)
 *   - BlogBux    → 'publishing'    (multi-user blogging)
 */
export type ProjectDomain = KnownOrString<'marketplace' | 'productivity' | 'publishing'>;

/**
 * A project's categorization — supports the "multiple categories"
 * requirement through the `domains` array:
 *   - `scope`   is always exactly one verbatim label;
 *   - `domains` is zero-or-more product domains (open-ended).
 */
export interface ProjectCategory {
  /** Original scope label, verbatim from the source. */
  scope: ProjectScope;
  /** Zero or more product domains. Absent == no domain assigned. */
  domains?: ProjectDomain[];
}
import type { KnownOrString, Url } from './common';

/** What a link points to — drives icon, default label and open-behavior. */
export type ProjectLinkType = KnownOrString<'github' | 'demo' | 'documentation' | 'external'>;

/**
 * A project link. Supports source repositories (`'github'`), live demos
 * (`'demo'`), and anything else.
 *
 * `target`/`rel` are intentionally NOT part of the model — they are
 * presentation concerns derived from `type` at render time.
 */
export interface ProjectLink {
  /** Discriminator — chooses icon, default label, and external-link handling. */
  type: ProjectLinkType;
  /** Visible label, e.g. "GitHub", "Live demo". */
  label: string;
  /** Destination URL. */
  url: Url;
}
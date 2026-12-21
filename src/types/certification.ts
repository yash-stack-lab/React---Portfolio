import type { DateLabel, Url } from './common';
import type { ProjectMedia } from './project-media';

/**
 * A completed certification.
 *
 * Current reality: the source shows four certificates as images only
 * (HackerRank SQL Intermediate, Spoken Tutorial ×2, DataCamp Python
 * Intermediate) — no dates and no credential URLs exist on the page.
 * `date`/`credentialUrl` remain optional so the renderer omits them until
 * the owner provides real values. Nothing is fabricated.
 */
export interface Certification {
  /** Stable React/list key — generated when the item is created. */
  id: string;
  /** Certificate title, e.g. "SQL (Intermediate)". */
  title: string;
  /** Issuing organization, e.g. "HackerRank". */
  issuer?: string;
  /** Completion date when known (or a freeform period label). */
  date?: DateLabel;
  /** Verifiable credential URL — only when a real one exists. */
  credentialUrl?: Url;
  /** Scanned image of the certificate. */
  media?: ProjectMedia;
}
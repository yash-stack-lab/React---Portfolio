import type { DateLabel } from './common';

/** Shared timeline row fields. */
interface ExperienceBase {
  /** Stable React/list key — generated when the item is created. */
  id: string;
  /** Period label verbatim from source (e.g. "2019 - 2023", "2017"). */
  period?: DateLabel;
  /** Sortable years — present only when known; used for timeline ordering. */
  startYear?: number;
  endYear?: number;
  /** Optional location (city / institution city). */
  location?: string;
}

/**
 * A chapter of the "how I work" story.
 *
 * The source site currently contains **only** `education` entries (B.E.,
 * HSC, SSC) and zero work history — so any data file will consist of
 * education entries today. The union keeps the door open for real
 * `work` entries without ever requiring or suggesting fabricated ones.
 */
export type Experience =
  | (ExperienceBase & {
      kind: 'education';
      /** Qualification, e.g. "Bachelor of Engineering in Computer Science and Engineering". */
      degree: string;
      /** Institution, verbatim (including the source's original spelling). */
      institution: string;
      description?: string;
    })
  | (ExperienceBase & {
      kind: 'work';
      role: string;
      organization: string;
      description?: string;
      /** Related technology names — ties into `Technology` when needed. */
      technologies?: string[];
    });

/** Convenience: exhaustive switch key. */
export type ExperienceKind = Experience['kind'];
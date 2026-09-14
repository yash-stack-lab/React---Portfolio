import type { KnownOrString, Url } from './common';

/** Loose grouping used by the capabilities page and project chips. */
export type TechnologyGroup = KnownOrString<
  'language' | 'frontend' | 'backend' | 'database' | 'tool' | 'platform'
>;

/**
 * A technology associated with a project or capability.
 *
 * Honesty contract: `verified` distinguishes technologies an owner/repo
 * confirmed from ones merely *inferred* (the current site only implies
 * e.g. Django for Notey via the repository name). Renders may choose to
 * show inferred technologies as-is, annotate them, or omit them.
 */
export interface Technology {
  /** Display name, e.g. "Django". */
  name: string;
  /** Optional grouping for chips lists. */
  group?: TechnologyGroup;
  /** Optional reference URL (official docs / homepage). */
  url?: Url;
  /** `true` = confirmed by owner or repository; absent = unverified/inferred. */
  verified?: boolean;
}
import type { KnownOrString } from './common';

/** Grouping used by the capabilities page (design-system: grouped chips, not meter bars). */
export type SkillGroup = KnownOrString<'language' | 'frontend' | 'backend' | 'database' | 'tool'>;

/**
 * A self-reported capability.
 *
 * `level` preserves the source site's original percentage values (HTML 90,
 * C 70, …) without deleting data — the renderer decides whether to show a
 * numeric value, a stage label, or nothing (Blueprint replaced meters with
 * grouped chips; see design-system §10).
 */
export interface Skill {
  /** Stable React/list key — generated when the item is created. */
  id: string;
  /** Skill name, verbatim (e.g. "HTML"). */
  name: string;
  /** Grouping for capabilities presentation. */
  group?: SkillGroup;
  /** Optional one-line usage note (owner-written). */
  note?: string;
}
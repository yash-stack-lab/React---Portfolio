/**
 * Portfolio content model — public type surface.
 *
 * Re-export everything so content files and components import from the
 * barrel (`import type { Certification } from '@/types'`) instead of reaching
 * into individual files.
 *
 * All `export` statements here use `export type` to satisfy
 * `verbatimModuleSyntax` (react-architecture §5) — these are pure types.
 */

export type { KnownOrString, Url, DateLabel } from './common';

export type { ProjectMedia, MediaKind } from './project-media';
export type { Experience, ExperienceKind } from './experience';
export type { Skill, SkillGroup } from './skill';
export type { SocialLink, SocialPlatform } from './social';
export type { Certification } from './certification';
export type { SiteContent, ProfileContent, LabExperiment, PortfolioContent } from './content';
/**
 * Portfolio content model — public type surface.
 *
 * Re-export everything so content files and components import from the
 * barrel (`import type { Project } from '@/types'`) instead of reaching
 * into individual files.
 *
 * All `export` statements here use `export type` to satisfy
 * `verbatimModuleSyntax` (react-architecture §5) — these are pure types.
 */

export type { KnownOrString, Url, DateLabel } from './common';

export type { ProjectCategory, ProjectScope, ProjectDomain } from './category';
export type { Technology, TechnologyGroup } from './technology';
export type { ProjectLink, ProjectLinkType } from './project-link';
export type { ProjectMedia, MediaKind } from './project-media';
export type {
  CaseStudySection,
  CaseStudySectionKind,
  CaseStudyDiagram,
  CaseStudyArchitecture,
  ArchNode,
  ArchEdge,
} from './case-study';
export type { Project, ProjectStatus } from './project';
export type { Experience, ExperienceKind } from './experience';
export type { Skill, SkillGroup } from './skill';
export type { SocialLink, SocialPlatform } from './social';
export type { Certification } from './certification';
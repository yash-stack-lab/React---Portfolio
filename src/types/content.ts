import type { Certification } from "./certification";
import type { Experience } from "./experience";
import type { Skill } from "./skill";
import type { SocialLink } from "./social";

export interface SiteContent {
  /** Stable key — generated when the item is created. */
  id: string;
  name: string;
  domain: string;
  url: string;
  location: string;
  locality: string;
  roles: string[];
  email: string;
}

export interface ProfileContent {
  /** Stable key — generated when the item is created. */
  id: string;
  name: string;
  fullName: string;
  roles: string[];
  tagline: string;
  location: string;
  email: string;
  degree: string;
  bio: string[];
  principles: { statement: string; source: string }[];
}

export interface LabExperiment {
  /** Stable React/list key — generated when the item is created. */
  id: string;
  title: string;
  date: string;
  status: "in-progress" | "published" | "abandoned";
  note: string;
  links?: { label: string; url: string }[];
}

export interface PortfolioContent {
  site: SiteContent;
  socials: SocialLink[];
  profile: ProfileContent;
  skills: Skill[];
  experiences: Experience[];
  certifications: Certification[];
  lab: LabExperiment[];
}

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { defaultContent } from "./defaultContent";
import type {
  Certification,
  Experience,
  LabExperiment,
  PortfolioContent,
  Skill,
  SocialLink,
} from "@/types";

type ContentContextValue = {
  content: PortfolioContent;
  source: "default" | "remote";
  refresh: () => Promise<void>;
  parseErrors: string[];
};

const ContentContext = createContext<ContentContextValue>({
  content: defaultContent,
  source: "default",
  refresh: async () => {},
  parseErrors: [],
});

/* -------------------------------------------------------------
   Type guards
   ------------------------------------------------------------- */

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((v): v is string => typeof v === "string");
}

/* -------------------------------------------------------------
   Coercion helpers (return fallback when input is unusable)
   ------------------------------------------------------------- */

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function asStringArray(value: unknown, fallback: string[]): string[] {
  if (!isStringArray(value)) return fallback;
  return value.length > 0 ? value : fallback;
}

function ensureId(value: unknown): string {
  if (isObject(value) && typeof value.id === "string" && value.id.trim()) {
    return value.id;
  }
  return crypto.randomUUID();
}

/* -------------------------------------------------------------
   Per-subtype normalizers (each returns the normalized value or
   the default, pushing parse problems into `errors`)
   ------------------------------------------------------------- */

function normalizeSite(input: unknown, d: PortfolioContent["site"]): PortfolioContent["site"] {
  const siteIn = isObject(input) ? input : {};
  return {
    id: ensureId(siteIn.id),
    name: asString(siteIn.name, d.name),
    domain: asString(siteIn.domain, d.domain),
    url: asString(siteIn.url, d.url),
    location: asString(siteIn.location, d.location),
    locality: asString(siteIn.locality, d.locality),
    roles: asStringArray(siteIn.roles, d.roles),
    email: asString(siteIn.email, d.email),
  };
}

function normalizeProfile(input: unknown, site: PortfolioContent["site"], d: PortfolioContent["profile"]): PortfolioContent["profile"] {
  const profileIn = isObject(input) ? input : {};

  let principles: PortfolioContent["profile"]["principles"] = d.principles;
  if (Array.isArray(profileIn.principles)) {
    principles = profileIn.principles
      .filter(isObject)
      .map((p) => ({
        statement: asString(p.statement, ""),
        source: asString(p.source, ""),
      }))
      .filter((p) => p.statement);
    if (principles.length === 0) principles = d.principles;
  }

  return {
    id: ensureId(profileIn.id),
    name: asString(profileIn.name, site.name),
    fullName: asString(profileIn.fullName, d.fullName),
    roles: asStringArray(profileIn.roles, site.roles),
    tagline: asString(profileIn.tagline, d.tagline),
    location: asString(profileIn.location, site.location),
    email: asString(profileIn.email, site.email),
    degree: asString(profileIn.degree, d.degree),
    bio: asStringArray(profileIn.bio, d.bio),
    principles,
  };
}

function normalizeSocials(input: unknown, d: PortfolioContent["socials"]): PortfolioContent["socials"] {
  if (!Array.isArray(input)) return d;
  return input
    .filter(isObject)
    .map((s): SocialLink | null => {
      const url = asString(s.url, "");
      if (!url) return null;
      return {
        id: ensureId(s.id),
        platform: asString(s.platform, "link"),
        label: asString(s.label, asString(s.platform, "Link")),
        url,
      };
    })
    .filter((s): s is SocialLink => s !== null);
}

function normalizeSkills(input: unknown, d: PortfolioContent["skills"]): PortfolioContent["skills"] {
  if (!Array.isArray(input)) return d;
  return input
    .filter(isObject)
    .map((s): Skill | null => {
      const name = asString(s.name, "");
      if (!name) return null;
      const skill: Skill = { id: ensureId(s.id), name };
      const group = asString(s.group, "");
      if (group) skill.group = group;
      const note = asString(s.note, "");
      if (note) skill.note = note;
      return skill;
    })
    .filter((s): s is Skill => s !== null);
}

function normalizeExperienceItem(e: unknown): Experience | null {
  if (!isObject(e)) return null;
  const kind = asString(e.kind, "");
  const role = asString(e.role, "");
  const organization = asString(e.organization, "");
  const degree = asString(e.degree, "");
  const institution = asString(e.institution, "");
  const period = asString(e.period, "");
  const location = asString(e.location, "");
  const description = asString(e.description, "");
  const startYear = typeof e.startYear === "number" ? e.startYear : undefined;
  const endYear = typeof e.endYear === "number" ? e.endYear : undefined;
  const technologies = isStringArray(e.technologies) ? e.technologies : undefined;

  if (kind === "work") {
    if (!role || !organization) return null;
    return {
      id: ensureId(e.id),
      kind: "work",
      role,
      organization,
      ...(period ? { period } : {}),
      ...(startYear !== undefined ? { startYear } : {}),
      ...(endYear !== undefined ? { endYear } : {}),
      ...(location ? { location } : {}),
      ...(description ? { description } : {}),
      ...(technologies ? { technologies } : {}),
    };
  }

  if (kind === "education") {
    if (!degree || !institution) return null;
    return {
      id: ensureId(e.id),
      kind: "education",
      degree,
      institution,
      ...(period ? { period } : {}),
      ...(startYear !== undefined ? { startYear } : {}),
      ...(endYear !== undefined ? { endYear } : {}),
      ...(location ? { location } : {}),
      ...(description ? { description } : {}),
    };
  }

  return null;
}

function normalizeExperiences(input: unknown, d: PortfolioContent["experiences"]): PortfolioContent["experiences"] {
  if (!Array.isArray(input)) return d;
  return input.map(normalizeExperienceItem).filter((e): e is Experience => e !== null);
}

function normalizeCertificationItem(c: unknown): Certification | null {
  if (!isObject(c)) return null;
  const title = asString(c.title, "");
  if (!title) return null;

  const mediaIn = isObject(c.media) ? c.media : null;
  let media: PortfolioContent["certifications"][number]["media"] | undefined;
  if (mediaIn) {
    const src = asString(mediaIn.src, "");
    const alt = asString(mediaIn.alt, "");
    if (src && alt) {
      media = { src, alt };
      const kind = asString((mediaIn as Record<string, unknown>).kind, "");
      if (kind) (media as { kind?: string }).kind = kind;
    }
  }

  return {
    id: ensureId(c.id),
    title,
    ...(asString(c.issuer, "") ? { issuer: asString(c.issuer, "") } : {}),
    ...(asString(c.date, "") ? { date: asString(c.date, "") } : {}),
    ...(asString(c.credentialUrl, "") ? { credentialUrl: asString(c.credentialUrl, "") } : {}),
    ...(media ? { media } : {}),
  };
}

function normalizeCertifications(input: unknown, d: PortfolioContent["certifications"]): PortfolioContent["certifications"] {
  if (!Array.isArray(input)) return d;
  return input.map(normalizeCertificationItem).filter((c): c is Certification => c !== null);
}

function normalizeLabItem(x: unknown): LabExperiment | null {
  if (!isObject(x)) return null;
  const title = asString(x.title, "");
  if (!title) return null;

  const statusRaw = asString(x.status, "in-progress");
  const status: LabExperiment["status"] =
    ["in-progress", "published", "abandoned"].includes(statusRaw as never)
      ? (statusRaw as LabExperiment["status"])
      : "in-progress";

  let links: LabExperiment["links"];
  if (Array.isArray(x.links)) {
    links = x.links
      .filter(isObject)
      .map((l) => ({ label: asString(l.label, ""), url: asString(l.url, "") }))
      .filter((l) => l.label && l.url);
  } else {
    links = undefined;
  }

  return {
    id: ensureId(x.id),
    title,
    date: asString(x.date, ""),
    status,
    note: asString(x.note, ""),
    ...(links ? { links } : {}),
  };
}

function normalizeLab(input: unknown, d: PortfolioContent["lab"]): PortfolioContent["lab"] {
  if (!Array.isArray(input)) return d;
  return input.map(normalizeLabItem).filter((x): x is LabExperiment => x !== null);
}

/* -------------------------------------------------------------
   Orchestrator
   ------------------------------------------------------------- */

export interface NormalizeResult {
  content: PortfolioContent;
  errors: string[];
}

export function normalizeContent(input: unknown): NormalizeResult {
  const errors: string[] = [];
  const d = defaultContent;

  if (!isObject(input)) {
    errors.push("Input is not an object; using default content.");
    return { content: defaultContent, errors };
  }

  const site = normalizeSite(input.site, d.site);
  const profile = normalizeProfile(input.profile, site, d.profile);
  const socials = normalizeSocials(input.socials, d.socials);
  const skills = normalizeSkills(input.skills, d.skills);
  const experiences = normalizeExperiences(input.experiences, d.experiences);
  const certifications = normalizeCertifications(input.certifications, d.certifications);
  const lab = normalizeLab(input.lab, d.lab);

  return {
    content: { site, socials, profile, skills, experiences, certifications, lab },
    errors,
  };
}

/** Backwards-compatible wrapper: returns content only, discarding errors. */
export function normalizePortfolioContent(input: unknown): PortfolioContent {
  return normalizeContent(input).content;
}

/* -------------------------------------------------------------
   React context
   ------------------------------------------------------------- */

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PortfolioContent>(defaultContent);
  const [source, setSource] = useState<"default" | "remote">("default");
  const [parseErrors, setParseErrors] = useState<string[]>([]);

  const refresh = async () => {
    try {
      const res = await fetch("/api/content", { headers: { accept: "application/json" } });
      if (!res.ok) return;
      const data = (await res.json()) as unknown;
      const { content: normalized, errors } = normalizeContent(data);
      setContent(normalized);
      setSource("remote");
      setParseErrors(errors);
    } catch {
      // keep defaults
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const value = useMemo(
    () => ({ content, source, refresh, parseErrors }),
    [content, source, parseErrors]
  );
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}

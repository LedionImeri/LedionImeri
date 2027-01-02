import type { BrandIconName } from "@/lib/brand-paths";

export interface Picture {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type CodeLanguage = "php" | "ts" | "sql" | "cs";

export interface CodeExcerpt {
  /** Path shown to the reader. */
  file: string;
  /** Link to the file on GitHub. */
  href: string;
  language: CodeLanguage;
  source: string;
}

export interface TableSketch {
  name: string;
  columns: string[];
}

/** What sits under a project's interface: a real excerpt and the real tables it touches. */
export interface Underside {
  caption: string;
  code: CodeExcerpt;
  tables?: TableSketch[];
}

export interface ProjectLinks {
  live?: string;
  repo?: string;
  video?: string;
  report?: string;
}

export interface Decision {
  title: string;
  body: string;
  code?: CodeExcerpt;
}

export interface Project {
  slug: string;
  name: string;
  kind: string;
  year: string;
  /** Plain description of what this is and who did it, e.g. "Diploma project". */
  context: string;
  /** Something a visitor must know before opening the project, e.g. that it is a demonstration. */
  notice?: string;
  tagline: string;
  summary: string;
  features: string[];
  stack: string[];
  links: ProjectLinks;
  cover: Picture | null;
  underside?: Underside;
  layout: "wide" | "left" | "right";
  study: {
    problem: string;
    decisions: Decision[];
    team?: { name: string; role: string }[];
    gallery: (Picture & { caption: string })[];
  };
}

export interface SmallProject {
  name: string;
  description: string;
  stack: string[];
  links: ProjectLinks;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  published: string;
  thumbnail: string;
  projectSlug?: string;
}

export interface Skill {
  name: string;
  icon?: BrandIconName;
  /** Projects that use it. Leave empty for skills from study and practice. */
  usedIn: string[];
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  /** Shown to readers. */
  date: string;
  /** YYYY-MM or YYYY-MM-DD, used for sorting. */
  sortDate: string;
  kind: "Workshop" | "Bootcamp" | "Training" | "Game jam" | "Course" | "Certificate";
  description: string;
  /** File inside public/certifikatat/ (JPG, PNG or WebP). */
  image: string;
  width: number;
  height: number;
}

export interface Degree {
  title: string;
  institution: string;
  period: string;
  status: "Completed" | "In progress";
  description: string;
  facts?: { label: string; value: string }[];
  diploma?: Certificate;
}

export interface Milestone {
  date: string;
  lane: "study" | "build";
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "youtube" | "instagram";
  label: string;
  handle: string;
  url: string;
  note: string;
}

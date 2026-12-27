export type ProjectCategory = "iot" | "ai" | "web" | "mobile" | "desktop";

export interface Screenshot {
  src: string;
  width: number;
  height: number;
}

/** Translated text. `null` or an empty array means "not documented yet". */
export interface ProjectText {
  status: string;
  description: string;
  problem: string | null;
  solution: string | null;
  objectives: string[];
  features: string[];
  /** Data flow, in order. */
  architecture: string[];
  hardware: string[];
  software: string[];
  challenges: string[];
  screenshotNote?: string;
}

export interface ProjectFacts {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  featured: boolean;
  technologies: string[];
  protocols: string[];
  screenshots: Screenshot[];
  github: string | null;
  demo: string | null;
}

export type Project = ProjectFacts & ProjectText;

export interface Technology {
  name: string;
  /** Slugs of projects whose repository shows this technology in use. */
  usedIn: string[];
}

export interface TechnologyGroup {
  id: "mcu" | "lang" | "proto" | "sensors" | "platforms" | "apps" | "data" | "tools";
  code: string;
  items: Technology[];
}

export interface EducationEntry {
  id: "bac" | "ismaik" | "isitcom";
  institution: string;
  start: number;
  /** `null` while still enrolled. */
  end: number | null;
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  url?: string;
}

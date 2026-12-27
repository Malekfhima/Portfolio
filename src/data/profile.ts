import type { Certification, EducationEntry } from "@/types";

/**
 * Personal facts that do not depend on the language. Translated text lives in src/i18n.
 * Leave a value as `null` until it is real: the UI shows a labelled placeholder.
 */
export const profile = {
  name: "Malek Fhima",
  email: "malekfhima1@gmail.com" as string | null,
  cvPath: "/documents/cv_Malek_Fhima.pdf" as string | null,
  social: {
    github: "https://github.com/Malekfhima" as string | null,
    linkedin: "https://www.linkedin.com/in/malek-fhima-1898a8349" as string | null,
  },
};

export const education: EducationEntry[] = [
  { id: "isitcom", institution: "Institut Supérieur des Technologies de l’Information et de la Communication (ISITCom), Sousse", start: 2024, end: null },
  { id: "ismaik", institution: "Institut Supérieur des Mathématiques Appliquées et de l’Informatique de Kairouan", start: 2023, end: 2024 },
  { id: "bac", institution: "Lycée Farhat Hached, M’saken, Sousse", start: 2022, end: 2023 },
];

export const experience = [{ id: "stip" as const, company: "STIP — Société Tunisienne des Industries de Pneumatique" }];

export const certifications: Certification[] = [
  { title: "NVIDIA AI Certification", issuer: "NVIDIA" },
  { title: "CCNA 1 & 2", issuer: "Cisco" },
];

/** Titles of coursework projects, once confirmed. */
export const academicProjects: { title: string; description: string }[] = [];

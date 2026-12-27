import { projects } from "@/data/projects";
import { getDictionary, type Locale } from "@/i18n";
import type { Project, ProjectCategory } from "@/types";

export const categories: ProjectCategory[] = ["iot", "ai", "web", "mobile", "desktop"];

/** Facts merged with their text in the requested language. */
export const getProjects = (lang: Locale): Project[] => {
  const text = getDictionary(lang).projects;
  return projects.map((p) => ({ ...p, ...text[p.slug] }));
};

export const getProject = (slug: string, lang: Locale) => getProjects(lang).find((p) => p.slug === slug);

export function filterProjects(list: Project[], category: ProjectCategory | "all", query: string): Project[] {
  const q = query.trim().toLowerCase();
  return list.filter(
    (p) =>
      (category === "all" || p.categories.includes(category)) &&
      (!q || [p.title, p.description, ...p.technologies].join(" ").toLowerCase().includes(q)),
  );
}

/** Previous and next project, wrapping around both ends. */
export function getAdjacent(slug: string, lang: Locale) {
  const list = getProjects(lang);
  const i = list.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  const n = list.length;
  return { previous: list[(i - 1 + n) % n], next: list[(i + 1) % n] };
}

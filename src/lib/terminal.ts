import { education, profile } from "@/data/profile";
import { technologyGroups } from "@/data/technologies";
import { getDictionary, type Locale } from "@/i18n";
import { format, localeHref } from "@/i18n/config";
import { getProjects } from "@/lib/projects";

export interface TerminalLine {
  text: string;
  href?: string;
}

export const commands = ["help", "about", "skills", "projects", "iot", "education", "github", "linkedin", "contact", "clear"] as const;
type Command = Exclude<(typeof commands)[number], "clear">;

function handlers(lang: Locale): Record<Command, () => TerminalLine[]> {
  const t = getDictionary(lang);
  const to = (path: string) => localeHref(lang, path);
  const link = (value: string | null, label: string): TerminalLine[] => [value ? { text: value, href: value } : { text: `${label} ${t.terminal.missing}` }];
  const names = t.tech.names as Record<string, string>;
  return {
    help: () => [{ text: format(t.terminal.available, { list: commands.join(", ") }) }],
    about: () => [{ text: `${profile.name} — ${t.profile.title}` }, ...t.profile.introduction.map((text) => ({ text })), { text: t.terminal.openProfile, href: to("/about") }],
    skills: () => technologyGroups.map((g) => ({ text: `${t.tech.groups[g.id]}: ${g.items.map((i) => names[i.name] ?? i.name).join(", ")}` })),
    projects: () => getProjects(lang).map((p) => ({ text: `${p.title} [${p.categories.map((c) => t.archive.categories[c]).join(", ")}]`, href: to(`/projects/${p.slug}`) })),
    iot: () => getProjects(lang).filter((p) => p.categories.includes("iot")).map((p) => ({ text: `${p.title} — ${p.status}`, href: to(`/projects/${p.slug}`) })),
    education: () => education.map((e) => ({ text: `${e.start} – ${e.end ?? t.education.present} · ${t.education.entries[e.id]} · ${e.institution}`, href: to("/education") })),
    github: () => link(profile.social.github, "GitHub"),
    linkedin: () => link(profile.social.linkedin, "LinkedIn"),
    contact: () => [{ text: t.terminal.openContact, href: to("/contact") }],
  };
}

/** Pure lookup over a fixed command list: input is never evaluated. */
export function runCommand(input: string, lang: Locale): TerminalLine[] | "clear" {
  const name = input.trim().toLowerCase();
  if (!name) return [];
  if (name === "clear") return "clear";
  const table = handlers(lang);
  if (Object.hasOwn(table, name)) return table[name as Command]();
  return [{ text: format(getDictionary(lang).terminal.unknown, { name: name.slice(0, 40) }) }];
}

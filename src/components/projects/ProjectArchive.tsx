"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { projects as facts } from "@/data/projects";
import { format } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { categories, filterProjects, getProjects } from "@/lib/projects";
import type { ProjectCategory } from "@/types";
import { ProjectCard } from "./ProjectCard";

// Only offer categories that have at least one project.
const filters = ["all", ...categories.filter((c) => facts.some((p) => p.categories.includes(c)))] as const;

export function ProjectArchive() {
  const { lang, t } = useI18n();
  const projects = useMemo(() => getProjects(lang), [lang]);
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const results = filterProjects(projects, category, query).filter((p) => !featuredOnly || p.featured);
  const pill = "min-h-11 border border-line px-4 font-mono text-xs uppercase tracking-widest hover:border-cyan aria-pressed:border-cyan aria-pressed:bg-cyan aria-pressed:text-pcb";

  return (
    <div className="shell">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.archive.filter}>
          {filters.map((f) => (
            <button key={f} type="button" className={pill} aria-pressed={category === f} onClick={() => setCategory(f)}>
              {f === "all" ? t.archive.all : t.archive.categories[f]}
            </button>
          ))}
          <button type="button" className={pill} aria-pressed={featuredOnly} onClick={() => setFeaturedOnly((v) => !v)}>
            {t.archive.featured}
          </button>
        </div>
        <label className="block lg:w-72">
          <span className="sr-only">{t.archive.search}</span>
          <input type="search" className="field" placeholder={t.archive.placeholder} value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      <p role="status" className="mt-4 font-mono text-xs text-mist">{format(t.archive.count, { n: results.length, total: projects.length })}</p>
      <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((p) => (
            <motion.li layout key={p.slug} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
              <ProjectCard project={p} heading="h2" />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {results.length === 0 && <p className="panel mt-4 text-sm text-mist">{t.archive.empty}</p>}
    </div>
  );
}

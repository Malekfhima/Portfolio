"use client";
import Link from "next/link";
import { localeHref } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import type { Project } from "@/types";

export function ProjectCard({ project, heading: Heading = "h3" }: { project: Project; heading?: "h2" | "h3" }) {
  const { lang, t } = useI18n();
  return (
    <Link href={localeHref(lang, `/projects/${project.slug}`)} className="panel group flex h-full flex-col transition-colors hover:border-cyan">
      <div className="flex items-center justify-between gap-2">
        <p className="label">{project.categories.map((c) => t.archive.categories[c]).join(" · ")}</p>
        {project.featured && <span className="font-mono text-[10px] uppercase tracking-widest text-signal">{t.archive.featured}</span>}
      </div>
      <Heading className="mt-3 text-xl font-semibold group-hover:text-cyan">{project.title}</Heading>
      <p className="mt-2 flex-1 text-sm text-mist">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 5).map((name) => (
          <li key={name} dir="ltr" className="chip-tag">{name}</li>
        ))}
      </ul>
      <p className="mt-4 border-t border-line pt-3 font-mono text-[11px] text-mist">
        <span aria-hidden="true" className="me-2 inline-block size-1.5 rounded-full bg-signal" />
        {project.status}
      </p>
    </Link>
  );
}

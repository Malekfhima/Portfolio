"use client";
import Link from "next/link";
import { useState } from "react";
import { technologyGroups } from "@/data/technologies";
import { Arrow } from "@/components/hardware-ui";
import { projects } from "@/data/projects";
import { format, localeHref } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";

export function TechStack() {
  const { lang, t } = useI18n();
  const names = t.tech.names as Record<string, string>;
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="shell grid gap-6 md:grid-cols-2">
      {technologyGroups.map((group) => (
        <section key={group.id} aria-labelledby={`g-${group.id}`} className="panel">
          <div className="flex items-baseline justify-between">
            <h2 id={`g-${group.id}`} className="text-lg font-semibold">{t.tech.groups[group.id]}</h2>
            <span className="font-mono text-xs text-signal">{group.code}</span>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {group.items.map((item) => {
              const key = `${group.id}-${item.name}`;
              const open = active === key;
              return (
                <li key={key} className={open ? "col-span-2" : ""}>
                  <button type="button" aria-expanded={open} onClick={() => setActive(open ? null : key)} className="group relative w-full border border-line bg-pcb px-3 py-3 text-start transition-colors hover:border-cyan aria-expanded:border-cyan">
                    {/* Package pins */}
                    <span aria-hidden="true" className="absolute -start-1 top-1/2 h-5 w-1 -translate-y-1/2 bg-[repeating-linear-gradient(var(--color-steel)_0_3px,transparent_3px_8px)] group-hover:bg-[repeating-linear-gradient(var(--color-cyan)_0_3px,transparent_3px_8px)]" />
                    <span className="block text-sm font-medium"><bdi>{names[item.name] ?? item.name}</bdi></span>
                    <span className="mt-1 block font-mono text-[10px] text-mist">{item.usedIn.length ? format(t.tech.linked, { n: item.usedIn.length }) : t.tech.none}</span>
                  </button>
                  {open && (
                    <div className="border border-t-0 border-cyan bg-pcb p-3 font-mono text-xs">
                      {item.usedIn.length === 0 && <p className="text-mist">{t.tech.noneDetail}</p>}
                      <ul className="flex flex-wrap gap-x-4">
                        {item.usedIn.map((slug) => (
                          <li key={slug}>
                            <Link href={localeHref(lang, `/projects/${slug}`)} className="inline-block py-1 text-cyan hover:underline">{projects.find((p) => p.slug === slug)?.title ?? slug} <Arrow /></Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

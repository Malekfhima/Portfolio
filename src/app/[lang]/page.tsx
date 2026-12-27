import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/hardware-ui";
import { HomeExperience } from "@/components/hero/HomeExperience";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/shared/Reveal";
import { Terminal } from "@/components/terminal/Terminal";
import { site } from "@/data/site";
import { localeHref } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { getPageLocale, type LangParams } from "@/lib/params";
import { getProjects } from "@/lib/projects";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  const { lang, t } = await getPageLocale(props);
  return { ...pageMetadata(lang, "/", site.name, t.site.description), title: { absolute: `${site.name} — ${t.site.slogan}` } };
}

export default async function HomePage(props: LangParams) {
  const { lang, t } = await getPageLocale(props);
  return (
    <>
      <HomeExperience />
      <Reveal className="shell pt-24">
        <SectionTitle label={t.home.featuredLabel} title={t.home.featuredTitle} />
        <ul className="grid gap-5 md:grid-cols-3">
          {getProjects(lang).filter((p) => p.featured).map((p) => (
            <li key={p.slug}><ProjectCard project={p} /></li>
          ))}
        </ul>
        <Link href={localeHref(lang, "/projects")} className="btn btn-ghost mt-6">{t.home.allProjects}</Link>
      </Reveal>
      <Reveal className="shell pt-24">
        <SectionTitle label={t.home.terminalLabel} title={t.home.terminalTitle} />
        <Terminal />
      </Reveal>
    </>
  );
}

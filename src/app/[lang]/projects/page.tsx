import type { Metadata } from "next";
import { PageHeader } from "@/components/hardware-ui";
import { ProjectArchive } from "@/components/projects/ProjectArchive";
import { pageMetadata } from "@/lib/metadata";
import { getPageLocale, type LangParams } from "@/lib/params";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  const { lang, t } = await getPageLocale(props);
  return pageMetadata(lang, "/projects", t.archive.metaTitle, t.archive.metaDescription);
}

export default async function ProjectsPage(props: LangParams) {
  const { t } = await getPageLocale(props);
  return (
    <>
      <PageHeader code={t.archive.code} title={t.archive.title}>{t.archive.intro}</PageHeader>
      <ProjectArchive />
    </>
  );
}

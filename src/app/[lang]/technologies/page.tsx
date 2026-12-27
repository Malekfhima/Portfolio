import type { Metadata } from "next";
import { PageHeader } from "@/components/hardware-ui";
import { TechStack } from "@/components/technologies/TechStack";
import { pageMetadata } from "@/lib/metadata";
import { getPageLocale, type LangParams } from "@/lib/params";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  const { lang, t } = await getPageLocale(props);
  return pageMetadata(lang, "/technologies", t.tech.metaTitle, t.tech.metaDescription);
}

export default async function TechnologiesPage(props: LangParams) {
  const { t } = await getPageLocale(props);
  return (
    <>
      <PageHeader code={t.tech.code} title={t.tech.title}>{t.tech.intro}</PageHeader>
      <TechStack />
    </>
  );
}

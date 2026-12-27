import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";

export type LangParams = { params: Promise<{ lang: string }> };

/** The language of the current route and its dictionary; 404 for anything else. */
export async function getPageLocale({ params }: LangParams) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, t: getDictionary(lang) };
}

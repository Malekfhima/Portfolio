import type { Metadata } from "next";
import { site } from "@/data/site";
import { defaultLocale, localeHref, locales, type Locale } from "@/i18n/config";

/** Canonical and alternate-language links for one page. */
export function pageMetadata(lang: Locale, path: string, title: string, description: string): Metadata {
  const languages = Object.fromEntries([...locales.map((l) => [l, localeHref(l, path)]), ["x-default", localeHref(defaultLocale, path)]]);
  return {
    title,
    description,
    alternates: { canonical: localeHref(lang, path), languages },
    openGraph: { type: "website", siteName: site.name, locale: lang, title, description },
  };
}

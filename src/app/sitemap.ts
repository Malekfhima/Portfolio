import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { navigation, site } from "@/data/site";
import { localeHref, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  return [...navigation.map((n) => n.href), ...projects.map((p) => `/projects/${p.slug}`)].flatMap((path) =>
    locales.map((lang) => ({
      url: url(localeHref(lang, path)),
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, url(localeHref(l, path))])) },
    })),
  );
}

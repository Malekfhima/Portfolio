export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeNames: Record<Locale, string> = { en: "English", fr: "Français", ar: "العربية" };

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const dirOf = (lang: Locale) => (lang === "ar" ? "rtl" : "ltr");

/** "/projects" becomes "/fr/projects". */
export const localeHref = (lang: Locale, path: string) => `/${lang}${path === "/" ? "" : path}`;

export function stripLocale(pathname: string): string {
  const [, first = "", ...rest] = pathname.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : pathname;
}

/** A saved choice wins, then the browser's Accept-Language preference. */
export function negotiate(saved: string | undefined, header: string | null): Locale {
  if (saved && isLocale(saved)) return saved;
  const ranked = (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((p) => p.q > 0)
    .sort((a, b) => b.q - a.q);
  return ranked.map((p) => p.lang).find(isLocale) ?? defaultLocale;
}

export const format = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));

"use client";
import { usePathname } from "next/navigation";
import { localeHref, localeNames, locales, stripLocale, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";

function remember(lang: Locale) {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher() {
  const { lang, t } = useI18n();
  const path = stripLocale(usePathname());
  return (
    <ul aria-label={t.nav.language} className="flex border border-line" dir="ltr">
      {locales.map((l) => (
        <li key={l}>
          {/* A full load, so the page direction and fonts switch cleanly. */}
          <a href={localeHref(l, path)} hrefLang={l} lang={l} title={localeNames[l]} onClick={() => remember(l)} aria-current={l === lang ? "true" : undefined} className="flex min-h-9 min-w-10 items-center justify-center px-2 font-mono text-xs uppercase text-mist hover:text-ice aria-[current=true]:bg-cyan aria-[current=true]:text-pcb">
            {l === "ar" ? "ع" : l}
            <span className="sr-only"> — {localeNames[l]}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

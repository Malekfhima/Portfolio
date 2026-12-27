import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { site } from "@/data/site";
import { getDictionary } from "@/i18n";
import { dirOf, isLocale, locales } from "@/i18n/config";
import { I18nProvider } from "@/i18n/provider";
import { getPageLocale, type LangParams } from "@/lib/params";
import "lenis/dist/lenis.css";
import "@/styles/globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", adjustFontFallback: false });
const body = Inter({ subsets: ["latin"], variable: "--font-inter", adjustFontFallback: false });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", adjustFontFallback: false });
// Downloaded only when Arabic text is on screen.
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-arabic", preload: false, adjustFontFallback: false });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} — ${t.site.slogan}`, template: `%s · ${site.name}` },
    description: t.site.description,
  };
}

export const viewport: Viewport = { themeColor: "#080d14" };

export default async function RootLayout({ children, params }: LangParams & { children: ReactNode }) {
  const { lang, t } = await getPageLocale({ params });
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${display.variable} ${body.variable} ${mono.variable} ${arabic.variable}`}>
      <body>
        <I18nProvider lang={lang} dictionary={t}>
          <a href="#content" className="btn btn-primary sr-only focus:not-sr-only focus:fixed! focus:start-3 focus:top-3 focus:z-50">
            {t.nav.skip}
          </a>
          <SmoothScroll />
          <Navbar />
          <main id="content" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}

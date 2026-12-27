"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, site } from "@/data/site";
import { localeHref, stripLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  const route = stripLocale(pathname);
  // The menu is open only for the route it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const active = (href: string) => (href === "/" ? route === "/" : route.startsWith(href));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = (marker: boolean) => navigation.map((item) => (
    <li key={item.href}>
      <Link
        href={localeHref(lang, item.href)}
        onClick={() => setOpenOn(null)}
        aria-current={active(item.href) ? "page" : undefined}
        className="relative block px-3 py-3 font-mono text-xs uppercase tracking-widest text-mist hover:text-ice aria-[current=page]:text-cyan"
      >
        {t.nav[item.key]}
        {marker && active(item.href) && <motion.span layoutId="nav-marker" className="absolute inset-x-3 bottom-1 h-px bg-cyan" />}
      </Link>
    </li>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-pcb/85 backdrop-blur-sm">
      <nav aria-label={t.nav.label} className="shell flex h-16 items-center justify-between">
        <Link href={localeHref(lang, "/")} dir="ltr" className="flex items-center gap-2 py-2 font-display text-lg font-bold">
          <Cpu aria-hidden="true" className="size-5 text-cyan" />
          {site.name}
        </Link>
        <ul className="hidden xl:flex">{links(true)}</ul>
        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <button type="button" className="p-3 xl:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpenOn(open ? null : pathname)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{open ? t.nav.close : t.nav.open}</span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="shell max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-pcb pb-3 xl:hidden">
            {links(false)}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

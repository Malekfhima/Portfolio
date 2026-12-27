"use client";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Arrow } from "@/components/hardware-ui";
import { hardwareComponents, type ComponentId } from "@/data/hardware";
import { localeHref } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";

export function ComponentPanel({ selected, onClose }: { selected: ComponentId | null; onClose: () => void }) {
  const { lang, t } = useI18n();
  const info = hardwareComponents.find((c) => c.id === selected);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;
    const previous = document.activeElement as HTMLElement | null;
    close.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [selected, onClose]);

  return (
    <AnimatePresence>
      {info && (
        <motion.aside
          key={info.id}
          role="dialog"
          aria-labelledby="component-title"
          initial={{ opacity: 0, x: lang === "ar" ? -24 : 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: lang === "ar" ? -24 : 24 }}
          className="panel fixed inset-x-3 bottom-3 z-30 bg-panel! sm:start-auto sm:end-5 sm:bottom-5 sm:w-80"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="label">{t.panel.component} <bdi>{info.ref}</bdi></p>
            <button ref={close} type="button" onClick={onClose} className="-m-2 p-2 text-mist hover:text-cyan" aria-label={t.panel.close}>
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
          <h2 id="component-title" className="mt-2 text-xl font-semibold">{t.hardware[info.id].name}</h2>
          <p className="mt-2 text-sm text-mist">{t.hardware[info.id].summary}</p>
          <ul className="mt-3 space-y-1 font-mono text-xs">
            {t.hardware[info.id].facts.map((f) => (
              <li key={f}><span className="text-signal rtl:inline-block rtl:-scale-x-100">▸</span> {f}</li>
            ))}
          </ul>
          <Link href={localeHref(lang, info.href)} className="mt-4 inline-block py-1 font-mono text-xs uppercase tracking-widest text-cyan hover:underline">
            {t.common.explore} <Arrow />
          </Link>
          <p className="mt-2 text-[11px] text-steel">{t.panel.note}</p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

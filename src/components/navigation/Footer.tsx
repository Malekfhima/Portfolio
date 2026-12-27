"use client";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/provider";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-line bg-navy">
      <div className="shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs uppercase tracking-widest text-mist">
          <bdi>{site.name}</bdi> — {t.site.slogan}
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}

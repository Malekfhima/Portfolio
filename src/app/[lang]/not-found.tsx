"use client";
import Link from "next/link";
import { PageHeader } from "@/components/hardware-ui";
import { localeHref } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";

export default function NotFound() {
  const { lang, t } = useI18n();
  return (
    <>
      <PageHeader code={t.notFound.code} title={t.notFound.title}>{t.notFound.text}</PageHeader>
      <div className="shell"><Link href={localeHref(lang, "/")} className="btn btn-primary">{t.notFound.back}</Link></div>
    </>
  );
}

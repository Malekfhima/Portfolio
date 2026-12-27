"use client";
import { Download } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { useI18n } from "@/i18n/provider";

export function CvButton() {
  const { t } = useI18n();
  const [notice, setNotice] = useState(false);
  if (profile.cvPath)
    return (
      <a href={profile.cvPath} download className="btn btn-ghost">
        <Download aria-hidden="true" className="size-4" /> {t.home.cv}
      </a>
    );
  return (
    <>
      <button type="button" className="btn btn-ghost" onClick={() => setNotice(true)}>
        <Download aria-hidden="true" className="size-4" /> {t.home.cv}
      </button>
      <p role="status" className="w-full font-mono text-xs text-signal empty:hidden">
        {notice ? t.home.cvMissing : ""}
      </p>
    </>
  );
}

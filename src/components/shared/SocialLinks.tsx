"use client";
import { profile } from "@/data/profile";
import { useI18n } from "@/i18n/provider";

export function SocialLinks({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const links = [
    { label: "GitHub", href: profile.social.github },
    { label: "LinkedIn", href: profile.social.linkedin },
    { label: t.common.email, href: profile.email && `mailto:${profile.email}` },
  ];
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs uppercase tracking-widest ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          {l.href ? (
            <a href={l.href} className="inline-block py-2 text-ice hover:text-cyan" {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
              {l.label}
            </a>
          ) : (
            <span className="inline-block py-2 text-mist" title={t.common.notConfigured}>{l.label} —</span>
          )}
        </li>
      ))}
    </ul>
  );
}

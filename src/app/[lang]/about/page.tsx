import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SectionTitle } from "@/components/hardware-ui";
import { Reveal } from "@/components/shared/Reveal";
import { education, experience, profile } from "@/data/profile";
import { localeHref } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { getPageLocale, type LangParams } from "@/lib/params";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  const { lang, t } = await getPageLocale(props);
  return pageMetadata(lang, "/about", t.about.metaTitle, t.about.metaDescription);
}

export default async function AboutPage(props: LangParams) {
  const { lang, t } = await getPageLocale(props);
  const a = t.about;
  return (
    <>
      <PageHeader code={a.code} title={profile.name}>{t.profile.title}</PageHeader>
      <div className="shell space-y-20">
        <section className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4 font-display text-xl leading-relaxed sm:text-2xl">
            {t.profile.introduction.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="panel space-y-4 self-start text-sm">
            <div><dt className="label">{a.specialization}</dt><dd className="mt-1 text-mist">{t.profile.specialization}</dd></div>
            <div>
              <dt className="label">{a.interests}</dt>
              <dd className="mt-2"><ul className="flex flex-wrap gap-1.5">{t.profile.interests.map((i) => <li key={i} className="chip-tag">{i}</li>)}</ul></dd>
            </div>
            <div><dt className="label">{a.location}</dt><dd className="mt-1">{t.profile.location}</dd></div>
          </dl>
        </section>
        <Reveal>
          <SectionTitle label={a.principles} title={a.philosophy} />
          <ol className="grid gap-5 md:grid-cols-3">
            {t.profile.philosophy.map((p, i) => (
              <li key={p.title} className="panel">
                <span className="font-mono text-xs text-signal">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-mist">{p.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal>
          <SectionTitle label={a.experienceLabel} title={a.experience} />
          {experience.map((job) => (
            <article key={job.id} className="panel">
              <p className="font-mono text-xs text-signal">{t.experience[job.id].period}</p>
              <h3 className="mt-2 text-lg font-semibold">{t.experience[job.id].role}</h3>
              <p className="text-sm text-mist"><bdi>{job.company}</bdi></p>
              <ul className="mt-3 space-y-1.5 text-sm text-mist">
                {t.experience[job.id].points.map((point) => <li key={point}><span className="me-2 inline-block text-signal rtl:-scale-x-100">▸</span>{point}</li>)}
              </ul>
            </article>
          ))}
        </Reveal>
        <Reveal className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionTitle label={a.explorationsLabel} title={a.explorations} />
            <ul className="flex flex-wrap gap-2">{t.profile.explorations.map((x) => <li key={x} className="chip-tag">{x}</li>)}</ul>
          </div>
          <div>
            <SectionTitle label={a.languagesLabel} title={a.languages} />
            <ul className="space-y-1 text-mist">{t.profile.languages.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </Reveal>
        <Reveal className="grid gap-10 md:grid-cols-2">
          <div>
            <SectionTitle label={a.path} title={a.journey} />
            <ol className="space-y-3 border-s border-cyan ps-4">
              {education.map((e) => (
                <li key={e.id}>
                  <span className="block">{e.start} – {e.end ?? t.education.present} · {t.education.entries[e.id]}</span>
                  <bdi className="text-sm text-mist">{e.institution}</bdi>
                </li>
              ))}
            </ol>
            <Link href={localeHref(lang, "/education")} className="btn btn-ghost mt-5">{a.timeline}</Link>
          </div>
          <div>
            <SectionTitle label={a.next} title={a.objectives} />
            <ul className="space-y-2 text-mist">
              {t.profile.objectives.map((o) => <li key={o}><span className="me-2 inline-block text-signal rtl:-scale-x-100">▸</span>{o}</li>)}
            </ul>
          </div>
        </Reveal>
      </div>
    </>
  );
}

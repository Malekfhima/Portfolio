import type { Metadata } from "next";
import { PageHeader, Placeholder, SectionTitle } from "@/components/hardware-ui";
import { academicProjects, certifications, education } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";
import { getPageLocale, type LangParams } from "@/lib/params";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  const { lang, t } = await getPageLocale(props);
  return pageMetadata(lang, "/education", t.education.metaTitle, t.education.metaDescription);
}

export default async function EducationPage(props: LangParams) {
  const { t } = await getPageLocale(props);
  const e = t.education;
  return (
    <>
      <PageHeader code={e.code} title={e.title} />
      <div className="shell space-y-16">
        <section>
          <SectionTitle label={e.timeline} title={e.path} />
          <ol className="border-s border-line">
            {education.map((entry) => (
              <li key={entry.id} className="relative pb-8 ps-6">
                <span aria-hidden="true" className="absolute -start-[5px] top-2 size-2.5 rounded-full bg-cyan" />
                <p className="font-mono text-xs text-mist">{entry.start} – {entry.end ?? e.present}</p>
                <h3 className="mt-2 text-xl font-semibold">{e.entries[entry.id]}</h3>
                <p className="mt-1 text-mist"><bdi>{entry.institution}</bdi></p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <SectionTitle label={e.credentials} title={e.certifications} />
          {certifications.length ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c.title} className="panel">
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="text-sm text-mist">{[c.issuer, c.date].filter(Boolean).join(" · ")}</p>
                  {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="text-sm text-cyan underline">{e.verify}</a>}
                </li>
              ))}
            </ul>
          ) : <Placeholder>{e.noCertification}</Placeholder>}
        </section>
        {academicProjects.length > 0 && (
          <section>
            <SectionTitle label={e.coursework} title={e.academic} />
            <ul className="grid gap-4 sm:grid-cols-2">
              {academicProjects.map((p) => (
                <li key={p.title} className="panel"><h3 className="font-semibold">{p.title}</h3><p className="text-sm text-mist">{p.description}</p></li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Arrow, PageHeader, Placeholder } from "@/components/hardware-ui";
import { projects } from "@/data/projects";
import { format, localeHref } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { getPageLocale } from "@/lib/params";
import { getAdjacent, getProject } from "@/lib/projects";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await getPageLocale({ params });
  const project = getProject((await params).slug, lang);
  return project ? pageMetadata(lang, `/projects/${project.slug}`, project.title, project.description) : {};
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-[12rem_1fr]">
      <h2 className="label pt-1">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

const List = ({ items, missing }: { items: string[]; missing: string }) =>
  items.length ? (
    <ul className="space-y-1.5 text-mist">
      {items.map((i) => <li key={i}><span className="me-2 inline-block text-signal rtl:-scale-x-100">▸</span>{i}</li>)}
    </ul>
  ) : (
    <Placeholder>{missing}</Placeholder>
  );

const Text = ({ value, missing }: { value: string | null; missing: string }) => (value ? <p className="text-mist">{value}</p> : <Placeholder>{missing}</Placeholder>);

export default async function ProjectPage({ params }: Props) {
  const { lang, t } = await getPageLocale({ params });
  const { slug } = await params;
  const project = getProject(slug, lang);
  const adjacent = getAdjacent(slug, lang);
  const d = t.detail;
  const missing = t.common.toComplete;
  if (!project || !adjacent) notFound();
  return (
    <>
      <PageHeader code={`${d.caseStudy} · ${project.categories.map((c) => t.archive.categories[c]).join(" · ")}`} title={project.title}>{project.description}</PageHeader>
      <article className="shell">
        <Block title={d.overview}>
          <p className="font-mono text-sm"><span className="status-dot me-2" aria-hidden="true" />{project.status}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((name) => <li key={name} dir="ltr" className="chip-tag">{name}</li>)}
          </ul>
          <h3 className="mt-6 mb-2 text-lg font-semibold">{d.objectives}</h3>
          <List items={project.objectives} missing={missing} />
          <h3 className="mt-6 mb-2 text-lg font-semibold">{d.features}</h3>
          <List items={project.features} missing={missing} />
        </Block>
        <Block title={d.problem}><Text value={project.problem} missing={missing} /></Block>
        <Block title={d.solution}><Text value={project.solution} missing={missing} /></Block>
        <Block title={d.architecture}>
          {project.architecture.length ? (
            <ol className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
              {project.architecture.map((node, i) => (
                <li key={node} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
                  <span className="w-full border border-cyan/60 bg-navy px-3 py-3 text-center text-sm lg:flex-1">{node}</span>
                  {i < project.architecture.length - 1 && <span aria-hidden="true" className="rotate-90 text-cyan lg:rotate-0 lg:rtl:rotate-180">→</span>}
                </li>
              ))}
            </ol>
          ) : <Placeholder>{missing}</Placeholder>}
        </Block>
        {project.hardware.length > 0 && <Block title={d.hardware}><List items={project.hardware} missing={missing} /></Block>}
        <Block title={d.software}><List items={project.software} missing={missing} /></Block>
        {project.protocols.length > 0 && <Block title={d.protocols}><List items={project.protocols} missing={missing} /></Block>}
        <Block title={d.screenshots}>
          {project.screenshots.length ? (
            <>
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.screenshots.map((s, i) => (
                  <li key={s.src}>
                    <a href={s.src} target="_blank" rel="noreferrer" className="block border border-line bg-navy hover:border-cyan">
                      <Image src={s.src} alt={`${project.title} — ${format(d.screenshotAlt, { n: i + 1 })}`} width={s.width} height={s.height} sizes="(max-width: 640px) 100vw, 440px" className="aspect-4/3 w-full object-contain" />
                    </a>
                  </li>
                ))}
              </ul>
              {project.screenshotNote && <p className="mt-3 text-sm text-mist">{project.screenshotNote}</p>}
            </>
          ) : (
            <div className="grid-bg flex aspect-video max-w-md items-center justify-center border border-dashed border-line">
              <Placeholder>{d.noScreenshot}</Placeholder>
            </div>
          )}
        </Block>
        <Block title={d.challenges}><List items={project.challenges} missing={missing} /></Block>
        <Block title={d.links}>
          <div className="flex flex-wrap items-center gap-3">
            {project.github ? <a className="btn btn-primary" href={project.github} target="_blank" rel="noreferrer">{d.github}</a> : <Placeholder>{d.noGithub}</Placeholder>}
            {project.demo ? <a className="btn btn-ghost" href={project.demo} target="_blank" rel="noreferrer">{d.demo}</a> : <Placeholder>{d.noDemo}</Placeholder>}
          </div>
        </Block>
        <nav aria-label={d.nav} className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          <Link href={localeHref(lang, `/projects/${adjacent.previous.slug}`)} className="panel hover:border-cyan">
            <span className="label"><Arrow back /> {d.previous}</span>
            <span className="mt-1 block font-display text-lg">{adjacent.previous.title}</span>
          </Link>
          <Link href={localeHref(lang, `/projects/${adjacent.next.slug}`)} className="panel hover:border-cyan sm:text-end">
            <span className="label">{d.next} <Arrow /></span>
            <span className="mt-1 block font-display text-lg">{adjacent.next.title}</span>
          </Link>
        </nav>
      </article>
    </>
  );
}

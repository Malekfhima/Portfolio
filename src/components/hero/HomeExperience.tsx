"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Arrow } from "@/components/hardware-ui";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { hardwareComponents, type ComponentId } from "@/data/hardware";
import { site } from "@/data/site";
import { localeHref } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { ComponentPanel } from "./ComponentPanel";
import { CvButton } from "./CvButton";
import { HardwareStage } from "./HardwareStage";

const tourLinks = ["/technologies", "/lab", "/projects"];

export function HomeExperience() {
  const { lang, t } = useI18n();
  const to = (path: string) => localeHref(lang, path);
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [selected, setSelected] = useState<ComponentId | null>(null);
  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    return () => trigger.kill();
  }, []);

  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-intro]", { opacity: 0, y: 28, duration: 0.9, ease: "power3.out", stagger: 0.12 });
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="relative">
      <div className="grid-bg sticky top-0 h-svh overflow-hidden">
        <HardwareStage progress={progress} selected={selected} onSelect={setSelected} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-pcb via-pcb/70 to-transparent lg:inset-y-0 lg:end-auto lg:h-full lg:w-3/5 lg:bg-gradient-to-r lg:rtl:bg-gradient-to-l" />
      </div>

      <div className="pointer-events-none relative -mt-[100svh]">
        <section aria-labelledby="hero-title" className="shell flex min-h-svh flex-col justify-end pb-6 pt-[38svh] lg:justify-center lg:pt-24">
          <div className="max-w-xl *:pointer-events-auto">
            <p data-intro className="label">
              <span className="status-dot me-2" aria-hidden="true" />
              <bdi>{site.name}</bdi> · {t.home.overview}
            </p>
            <h1 data-intro id="hero-title" className="mt-4 text-4xl font-bold uppercase leading-[1.05] sm:text-6xl">
              {t.home.headline} <span className="text-cyan">{t.home.headlineAccent}</span>
            </h1>
            <p data-intro className="mt-4 font-mono text-sm uppercase tracking-widest text-ice">{t.profile.title}</p>
            <p data-intro className="mt-3 max-w-md text-mist">{t.profile.tagline}</p>
            <div data-intro className="mt-5 flex flex-wrap gap-2 sm:gap-3 max-sm:[&_.btn]:px-3">
              <Link href={to("/projects")} className="btn btn-primary">{t.home.projects}</Link>
              <Link href={to("/about")} className="btn btn-ghost">{t.home.about}</Link>
              <CvButton />
            </div>
            <div data-intro className="mt-4">
              <SocialLinks />
            </div>
          </div>

          <div data-intro className="pointer-events-auto mt-6 flex flex-wrap items-center gap-2 lg:mt-12" role="group" aria-label={t.home.components}>
            <span className="label me-2">{t.home.inspect}</span>
            {hardwareComponents.map((c) => (
              <button key={c.id} type="button" onClick={() => setSelected(c.id)} aria-pressed={selected === c.id} title={t.hardware[c.id].name} className="min-h-9 min-w-11 border border-line bg-pcb/80 px-3 font-mono text-xs hover:border-cyan aria-pressed:border-cyan aria-pressed:text-cyan">
                {c.ref}
                <span className="sr-only">: {t.hardware[c.id].name}</span>
              </button>
            ))}
          </div>
          <a href="#tour" className="pointer-events-auto mt-4 flex w-max items-center gap-2 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-mist hover:text-cyan">
            {t.home.scroll} <ChevronDown aria-hidden="true" className="size-4 motion-safe:animate-bounce" />
          </a>
        </section>

        <div id="tour">
          {t.home.tour.map((step, i) => (
            <section key={step.code} className="shell flex min-h-[90svh] items-end pb-12 lg:items-center lg:pb-0">
              <div className="panel pointer-events-auto max-w-sm">
                <p className="label">{step.code}</p>
                <h2 className="mt-3 text-2xl font-semibold">{step.title}</h2>
                <p className="mt-3 text-sm text-mist">{step.text}</p>
                <Link href={to(tourLinks[i])} className="mt-4 inline-block py-1 font-mono text-xs uppercase tracking-widest text-cyan hover:underline">
                  {step.cta} <Arrow />
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
      <ComponentPanel selected={selected} onClose={close} />
    </div>
  );
}

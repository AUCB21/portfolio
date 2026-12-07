'use client';

import Link from 'next/link';
import { Cta } from './Cta';
import { Icon } from './Icon';
import { useLocale } from './LocaleProvider';
import { SectionHeading } from './PageHeading';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { delay } from '@/lib/css';
import { projects, site, skills } from '@/lib/data';

export function HomeView({ pushed }: { pushed: Record<string, string> }) {
  const { t, pick } = useLocale();

  return (
    <>
      <section className="overflow-hidden px-4 pt-12">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-8 text-center">
          <h1
            style={delay(0.1)}
            className="rise title-grad m-0 inline-block max-w-[1100px] text-[clamp(40px,6vw,72px)] leading-[1.2] font-semibold tracking-[-0.02em] text-balance drop-shadow-[0_25px_25px_rgba(0,0,0,0.15)]"
          >
            {site.name}
          </h1>
          <p style={delay(0.2)} className="rise m-0 max-w-[680px] text-[clamp(16px,1.5vw,20px)] leading-[1.55] font-medium text-pretty text-mut">
            <span className="text-fg">{t.heroStrong}</span>
            {t.heroRest}
          </p>
          <div style={delay(0.3)} className="rise flex flex-wrap justify-center gap-4">
            <Link href="/projects" className="btn btn-pri h-11 px-8">{t.heroCta1}</Link>
            <Link href="/contact" className="btn btn-out h-11 px-8">
              {t.heroCta2}
              <Icon name="arrowRight" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-[1280px]">
          <SectionHeading title={t.featTitle} desc={t.featDesc} />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-8">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="flex">
                <ProjectCard project={p} pushed={pushed} />
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/projects" className="btn btn-out h-11 px-8">{t.featAll}</Link>
          </div>
        </div>
      </section>

      <section className="bg-mut50 px-6 py-20">
        <div className="mx-auto max-w-[1280px]">
          <SectionHeading title={t.stackTitle} desc={t.stackDesc} />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-6">
            {skills.map((s, i) => (
              <Reveal key={s.items[0]} delay={(i % 3) * 0.08} className="flex">
                <div className="relative flex-1 overflow-hidden rounded-lg border border-line bg-bg p-6 transition-shadow duration-300 hover:shadow-md">
                  <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
                  <div className="relative">
                    <span className="mb-4 grid size-12 place-items-center rounded-md bg-pri10 text-fg">
                      <Icon name={s.icon} size={24} />
                    </span>
                    <h3 className="m-0 mb-2 text-xl leading-[1.4] font-semibold">{pick(s.label)}</h3>
                    <p className="m-0 text-sm leading-[1.6] text-mut">{s.items.join(', ')}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}

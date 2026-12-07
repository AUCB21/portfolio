'use client';

import Image from 'next/image';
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
  const { locale, t, pick } = useLocale();

  return (
    <>
      <section className="overflow-hidden px-4 pt-12">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-8 text-center">
          <div style={delay(0)} className="rise box-border inline-flex h-[26px] items-center gap-2.5 rounded-full border border-line px-2.5 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-mut">
              <span className="size-1.5 rounded-full bg-[#22c55e]" />
              {t.avail}
            </span>
            <a href={site.cv[locale]} target="_blank" rel="noopener" className="flex items-center gap-1 hover:underline">
              {t.cv}
              <Icon name="arrowRight" size={12} />
            </a>
          </div>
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
          <div
            style={delay(0.45)}
            className="zoom w-full pt-8 [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]"
          >
            <a
              href="https://comunidad-penalista.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto block max-w-4xl overflow-hidden rounded-lg border border-line bg-bg shadow-xl"
            >
              <div className="grid h-8 grid-cols-[1fr_auto_1fr] items-center border-b border-line bg-mut40 px-4">
                <div className="flex gap-2">
                  <span className="size-3 rounded-full bg-[#ef4444]" />
                  <span className="size-3 rounded-full bg-[#eab308]" />
                  <span className="size-3 rounded-full bg-[#22c55e]" />
                </div>
                <span className="text-xs font-medium text-mut">comunidad-penalista.vercel.app</span>
                <span />
              </div>
              <div className="relative aspect-[1440/900] overflow-hidden">
                <Image src="/shots/penalista.png" alt={t.mockAlt} fill priority sizes="(min-width: 896px) 896px, 100vw" className="object-cover object-top" />
              </div>
            </a>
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

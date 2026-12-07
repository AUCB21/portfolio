'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Cta } from './Cta';
import { Icon } from './Icon';
import { useLocale } from './LocaleProvider';
import { PageHeading, SectionHeading } from './PageHeading';
import { Reveal } from './Reveal';
import { experience, site } from '@/lib/data';

export function AboutView() {
  const { locale, t, pick } = useLocale();

  return (
    <>
      <PageHeading title={t.aboutTitle} desc={t.aboutDesc} />

      <section className="px-6 pt-4 pb-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-12">
          <Reveal className="@container relative h-[400px] overflow-hidden rounded-lg border border-line bg-mutbg">
            {site.avatar ? (
              <Image src={site.avatar} alt={site.name} fill sizes="(min-width: 1280px) 616px, 100vw" className="object-cover" />
            ) : (
              <div className="grid-bg grid size-full place-items-center">
                {/* 28cqw: the initials shrink with the tile, so large text sizes cannot push them out of it */}
                <span role="img" aria-label={site.name} className="title-grad text-[min(6rem,28cqw)] font-bold tracking-[-0.04em]">{site.initials}</span>
              </div>
            )}
          </Reveal>
          <Reveal delay={0.15}>
            <h2 className="m-0 mb-6 text-3xl leading-[1.2] font-bold tracking-[-0.025em]">{t.storyTitle}</h2>
            <p className="m-0 mb-6 leading-[1.7] text-pretty text-mut">{t.story1}</p>
            <p className="m-0 leading-[1.7] text-pretty text-mut">{t.story2}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={site.cv[locale]} target="_blank" rel="noopener" className="btn btn-pri h-10 px-4">
                <Icon name="download" />
                {t.cv}
              </a>
              <Link href="/contact" className="btn btn-out h-10 px-4">{t.nav.contact}</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mut30 px-6 py-20">
        <div className="mx-auto max-w-[1280px]">
          <SectionHeading title={t.expTitle} desc={t.expDesc} className="mb-12" />
          <div className="relative mx-auto max-w-5xl">
            <div aria-hidden="true" className="absolute top-0 bottom-0 left-5 w-0.5 -translate-x-1/2 bg-line md:left-1/2" />
            <div className="flex flex-col gap-12">
              {experience.map((e, i) => (
                <Reveal
                  key={e.org}
                  delay={i * 0.1}
                  className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-5 md:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] md:gap-x-8"
                >
                  <div className="col-start-1 row-start-1 grid size-10 place-items-center justify-self-center rounded-full bg-pri text-prifg shadow-[0_0_0_6px_var(--tlring)] md:col-start-2">
                    <Icon name={e.icon} size={20} />
                  </div>
                  <div
                    className={`col-start-2 row-start-1 rounded-lg border border-line bg-bg p-6 text-left shadow-sm [overflow-wrap:anywhere] ${i % 2 === 0 ? 'md:col-start-1 md:text-right' : 'md:col-start-3'}`}
                  >
                    <div className="mb-2 text-xl font-bold">{pick(e.period)}</div>
                    <h3 className="m-0 mb-1 text-lg leading-[1.4] font-semibold">{pick(e.role)}</h3>
                    <p className="m-0 text-mut">{e.org}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}

'use client';

import Link from 'next/link';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { useLocale } from './LocaleProvider';
import { site } from '@/lib/data';

export function Cta() {
  const { locale, t } = useLocale();

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="rounded-xl border border-line bg-card p-[clamp(32px,5vw,48px)] shadow-sm">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <Icon name="briefcase" size={48} sw={1.75} className="mb-6 block" />
            <h2 className="m-0 mb-4 text-3xl leading-[1.2] font-bold tracking-[-0.025em]">{t.ctaTitle}</h2>
            <p className="m-0 mb-8 max-w-2xl text-pretty text-mut">{t.ctaDesc}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn btn-pri h-11 px-8">
                {t.ctaBtn}
                <Icon name="arrowRight" />
              </Link>
              <a href={site.cv[locale]} target="_blank" rel="noopener" className="btn btn-out h-11 px-8">
                {t.cv}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

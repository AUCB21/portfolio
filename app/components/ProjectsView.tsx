'use client';

import { useState } from 'react';
import { Cta } from './Cta';
import { useLocale } from './LocaleProvider';
import { PageHeading } from './PageHeading';
import { ProjectCard } from './ProjectCard';
import { delay } from '@/lib/css';
import { CATEGORIES, projects } from '@/lib/data';

export function ProjectsView({ pushed }: { pushed: Record<string, string> }) {
  const { t } = useLocale();
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('all');
  const shown = projects.filter((p) => cat === 'all' || p.cat === cat);

  return (
    <>
      <PageHeading title={t.projTitle} desc={t.projDesc} />
      <section className="bg-mut30 px-6 py-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap justify-center gap-3">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`h-10 cursor-pointer rounded-full border px-[18px] text-sm font-medium transition-colors duration-250 hover:border-mut ${cat === c ? 'border-pri bg-pri text-prifg' : 'border-line bg-bg text-fg'}`}
            >
              {t.cats[c]}
            </button>
          ))}
        </div>
      </section>
      <section className="px-6 py-20">
        {/* Keyed by category so the staggered entrance replays on every filter change. */}
        <h2 className="sr-only">{t.projList}</h2>
        <div key={cat} className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-8">
          {shown.map((p, i) => (
            <div key={p.title} style={delay(i * 0.06)} className="card-in flex">
              <ProjectCard project={p} pushed={pushed} preload={i === 0} />
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}

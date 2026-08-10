'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { timeline, ui } from '@/lib/data';
import type { TimelineEntry } from '@/lib/data';
import { useLocale } from './LocaleProvider';

type Kind = TimelineEntry['type'];

const dotStyles: Record<Kind, string> = {
  work: 'bg-sky-500 ring-sky-200 dark:ring-sky-900',
  education: 'bg-violet-500 ring-violet-200 dark:ring-violet-900',
  course: 'bg-emerald-500 ring-emerald-200 dark:ring-emerald-900',
};

const dotFill: Record<Kind, string> = {
  work: 'bg-sky-500',
  education: 'bg-violet-500',
  course: 'bg-emerald-500',
};

const chipOnStyles: Record<Kind, string> = {
  work: 'border-sky-500 bg-sky-500/[0.14]',
  education: 'border-violet-500 bg-violet-500/[0.14]',
  course: 'border-emerald-500 bg-emerald-500/[0.14]',
};

const badgeStyles: Record<Kind, string> = {
  work: 'bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300 border-sky-200 dark:border-sky-800',
  education: 'bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300 border-violet-200 dark:border-violet-800',
  course: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
};

function TimelineItem({ entry, index }: { entry: TimelineEntry; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { t } = useLocale();

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative pl-[30px] sm:pl-11"
    >
      {/* Decorative hover surface — absolutely positioned so it never affects <li> flow height. Bottom is pinned to 0 (not -inset'd) so it stops at this item's own edge instead of bleeding into the next item's badge row. */}
      <div
        className="absolute -top-4 -left-4 -right-4 bottom-0 rounded-2xl border border-transparent transition-[border-color,background-color,transform] duration-[.25s] pointer-events-none group-hover:border-zinc-300 dark:group-hover:border-zinc-700 group-hover:bg-zinc-50 dark:group-hover:bg-zinc-900 group-hover:translate-x-1"
        aria-hidden="true"
      />

      <span
        className={`absolute z-10 left-0 top-[20px] -translate-x-1/2 w-[9px] h-[9px] rounded-full border-2 border-zinc-50 dark:border-zinc-950 ring-[3px] ring-zinc-50 dark:ring-zinc-950 ${dotFill[entry.type]}`}
        aria-hidden="true"
      />

      <div className="relative transition-transform duration-[.25s] group-hover:translate-x-1">
        <div className="flex flex-col gap-2 pb-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${badgeStyles[entry.type]}`}>
              {t(ui.timeline.types[entry.type])}
            </span>
            <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">
              {t(entry.period)}
            </span>
          </div>

          <div>
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
              {entry.title}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{entry.subtitle}</p>
          </div>

          {entry.description && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t(entry.description)}
            </p>
          )}

          {entry.bullets && entry.bullets.length > 0 && (
            <ul className="flex flex-col gap-1 mt-1">
              {entry.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-zinc-400 dark:bg-zinc-600" aria-hidden="true" />
                  {t(bullet)}
                </li>
              ))}
            </ul>
          )}

          {entry.tags && entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {entry.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 text-xs rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {(entry.href || entry.github) && (
            <div className="flex gap-4">
              {entry.href && (
                <a href={entry.href} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
                  {t(ui.live)} ↗
                </a>
              )}
              {entry.github && (
                <a href={entry.github} target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                  GitHub ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.li>
  );
}

const ALL_ON: Record<Kind, boolean> = { work: true, education: true, course: true };

export function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { t } = useLocale();
  const [filters, setFilters] = useState<Record<Kind, boolean>>(ALL_ON);

  const toggle = (kind: Kind) => {
    setFilters((prev) => {
      const next = { ...prev, [kind]: !prev[kind] };
      // Safety rule: never allow an empty timeline.
      return next.work || next.education || next.course ? next : ALL_ON;
    });
  };

  const visibleTimeline = timeline.filter((entry) => filters[entry.type]);

  return (
    <section id="timeline" ref={ref} className="py-24 px-6 max-w-5xl mx-auto scroll-mt-[90px]">
      <motion.div
        className="flex flex-col gap-3 mb-12"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <span className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
          {t(ui.timeline.badge)}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {t(ui.timeline.heading)}
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-lg">
          {t(ui.timeline.description)}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mr-1">
            {t(ui.timeline.filter)}
          </span>
          {(Object.keys(filters) as Kind[]).map((kind) => {
            const on = filters[kind];
            const count = timeline.filter((e) => e.type === kind).length;
            return (
              <button
                key={kind}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(kind)}
                className={`h-9 px-[15px] rounded-full border text-[13px] flex items-center gap-1.5 transition-colors ${
                  on
                    ? `${chipOnStyles[kind]} text-zinc-900 dark:text-zinc-100`
                    : 'border-zinc-200 dark:border-zinc-800 bg-transparent text-zinc-400 dark:text-zinc-500 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${dotStyles[kind]}`} aria-hidden="true" />
                {t(ui.timeline.types[kind])}
                <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">{count}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="relative">
        <div
          className="absolute left-[5px] top-0 bottom-0 w-px bg-gradient-to-b from-zinc-300 dark:from-zinc-700 via-zinc-200 dark:via-zinc-800 to-transparent"
          aria-hidden="true"
        />
        <ul className="flex flex-col">
          {visibleTimeline.map((entry, i) => (
            <TimelineItem key={`${entry.title}-${i}`} entry={entry} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

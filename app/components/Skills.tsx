'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skillCategories, ui } from '@/lib/data';
import { useLocale } from './LocaleProvider';

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { t } = useLocale();

  return (
    <section id="skills" ref={ref} className="py-24 px-6 max-w-5xl mx-auto scroll-mt-[90px]">
      <motion.div
        className="flex flex-col gap-3 mb-12"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <span className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
          {t(ui.skills.badge)}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {t(ui.skills.heading)}
        </h2>
      </motion.div>

      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))' }}>
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.label.es}
            className="rounded-[18px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-[22px]"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.055 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
                {t(category.label)}
              </h3>
              <span className="text-[10.5px] font-mono text-zinc-400 dark:text-zinc-500">
                {category.items.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-[7px]">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="text-[13px] px-[13px] py-[7px] rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-indigo-500 hover:-translate-y-0.5 transition-[color,border-color,transform] duration-200 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

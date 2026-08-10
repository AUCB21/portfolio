'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { projects as fallbackProjects, ui } from '@/lib/data';
import type { Project } from '@/lib/data';
import { repoOverrides } from '@/lib/github-overrides';
import { useLocale } from './LocaleProvider';

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const divRef = useRef<HTMLDivElement>(null);
  const inView = useInView(divRef, { once: true, margin: '-80px' });
  const { t } = useLocale();

  return (
    <motion.article
      ref={divRef}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(index, 5) * 0.055, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex flex-col min-h-[270px] p-6 rounded-[18px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden transition-[border-color,background-color,transform] duration-[.25s] hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 hover:-translate-y-[5px]"
    >
      <div
        className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-35"
        aria-hidden="true"
      />

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-xl font-[650] tracking-[-0.02em] text-zinc-900 dark:text-zinc-100">
          {project.title}
        </h3>
        <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <p className="text-[14.5px] leading-[1.62] text-zinc-600 dark:text-zinc-400 mt-3" style={{ textWrap: 'pretty' }}>
        {t(project.description)}
      </p>

      <div className="flex flex-wrap gap-1.5 mt-[18px]">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10.5px] px-2 py-1 rounded-[6px] border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-2 mt-auto pt-5">
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-[38px] px-[15px] rounded-[10px] text-[13px] font-semibold bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 transition-[opacity,transform] hover:opacity-85 hover:-translate-y-px"
          >
            {t(ui.live)} ↗
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-[38px] px-[15px] rounded-[10px] text-[13px] border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 transition-[color,border-color,transform] hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-px"
          >
            <GitHubIcon />
            GitHub ↗
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function Work() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { t } = useLocale();
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);

  useEffect(() => {
    fetch('https://api.github.com/users/aucb21/repos?per_page=100&sort=updated', {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((r) => r.json())
      .then((repos: { name: string; description: string | null; html_url: string; homepage: string | null; language: string | null; fork: boolean }[]) => {
        const matched = repos.filter((r) => !r.fork && repoOverrides[r.name]);
        if (matched.length === 0) return; // keep fallback

        const isPinned = (name: string) => repoOverrides[name]?.pinned ?? false;
        const sorted = [...matched].sort((a, b) => (isPinned(b.name) ? 1 : 0) - (isPinned(a.name) ? 1 : 0));

        setProjects(sorted.map((repo) => {
          const ov = repoOverrides[repo.name];
          const fb = repo.description ?? repo.name;
          return {
            title: ov?.title ?? repo.name,
            description: ov?.description ?? { es: fb, en: fb },
            tags: ov?.tags ?? (repo.language ? [repo.language] : []),
            href: repo.homepage || undefined,
            github: repo.html_url,
          };
        }));
      })
      .catch(() => {}); // keep fallback on error
  }, []);

  return (
    <section id="work" ref={ref} className="py-24 px-6 max-w-5xl mx-auto scroll-mt-[90px]">
      <motion.div
        className="flex flex-col gap-3 mb-12"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <span className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
          {t(ui.work.badge)}
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {t(ui.work.heading)}
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 max-w-lg">
          {t(ui.work.description)}
        </p>
      </motion.div>

      <div className="grid gap-[18px]" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(316px, 100%), 1fr))' }}>
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

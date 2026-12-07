'use client';

import Image from 'next/image';
import { useSyncExternalStore } from 'react';
import { BrowserWindow } from './BrowserWindow';
import { Icon } from './Icon';
import { useLocale } from './LocaleProvider';
import type { Locale, Project } from '@/lib/data';

const noopSubscribe = () => () => {};

function relative(iso: string, now: number, locale: Locale) {
  const days = Math.max(0, Math.floor((now - new Date(iso).getTime()) / 864e5));
  const en = locale === 'en';
  if (days < 1) return en ? 'today' : 'hoy';
  if (days < 30) return en ? `${days} day${days === 1 ? '' : 's'} ago` : `hace ${days} día${days === 1 ? '' : 's'}`;
  if (days < 365) {
    const m = Math.floor(days / 30);
    return en ? `${m} month${m === 1 ? '' : 's'} ago` : `hace ${m} mes${m === 1 ? '' : 'es'}`;
  }
  const y = Math.floor(days / 365);
  return en ? `${y} year${y === 1 ? '' : 's'} ago` : `hace ${y} año${y === 1 ? '' : 's'}`;
}

export function ProjectCard({ project, pushed }: { project: Project; pushed: Record<string, string> }) {
  const { locale, t, pick } = useLocale();
  // "Updated X ago" depends on today's date, so it is only rendered on the client (server snapshot: null).
  const today = useSyncExternalStore(noopSubscribe, () => Math.floor(Date.now() / 864e5), () => null);
  const now = today === null ? null : today * 864e5;

  const title = locale === 'en' && project.titleEn ? project.titleEn : project.title;
  const latest = project.repos.map((r) => pushed[r]).filter(Boolean).sort().pop();
  const meta = project.private ? t.private : latest && now ? `${t.updated} ${relative(latest, now, locale)}` : '';

  return (
    <article className="proj-card group flex flex-1 flex-col overflow-hidden bg-card shadow-sm transition-shadow duration-300 hover:shadow-lg">
      <div className="relative h-48 flex-none overflow-hidden border-b border-line bg-mut50">
        {project.shot ? (
          <BrowserWindow url={project.shot.url}>
            <Image
              src={project.shot.src}
              alt={`${t.shotOf} ${title}`}
              fill
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </BrowserWindow>
        ) : (
          <>
            <div aria-hidden="true" className="grid-bg absolute inset-0" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center rounded-lg bg-pri10 text-fg">
                <Icon name={project.icon} size={30} sw={1.75} />
              </span>
            </div>
          </>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2.5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span key={s} className="inline-flex h-[22px] items-center rounded-full bg-mutbg px-2.5 text-xs font-semibold">
              {s}
            </span>
          ))}
        </div>
        <h3 className="m-0 mb-2 text-xl leading-[1.4] font-semibold tracking-[-0.025em]">{title}</h3>
        <p className="m-0 text-sm leading-[1.6] text-pretty text-mut">{pick(project.desc)}</p>
      </div>
      <div className="proj-foot flex flex-wrap items-center justify-between gap-2 border-t border-line bg-mut50">
        <span className="flex items-center gap-1.5 pl-4 text-xs text-mut">
          {project.private && <Icon name="lock" size={14} />}
          <span>{meta}</span>
        </span>
        <div className="ml-auto flex flex-wrap gap-2">
          {project.links.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="btn card-btn h-9 border border-line bg-pri10 px-3 text-fg hover:bg-mutbg">
              {label}
              <Icon name="external" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

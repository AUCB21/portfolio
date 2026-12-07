'use client';

import Link from 'next/link';
import { Icon } from './Icon';
import { useLocale } from './LocaleProvider';
import { PAGES, site } from '@/lib/data';
import type { IconName } from '@/lib/icons';

const socials: { label: string; href: string; icon: IconName; external: boolean }[] = [
  { label: 'GitHub', href: site.github, icon: 'github', external: true },
  { label: 'LinkedIn', href: site.linkedin, icon: 'linkedin', external: true },
  { label: 'Email', href: `mailto:${site.email}`, icon: 'mail', external: false },
];

// py-1 makes the row 28px tall (WCAG 2.5.8 needs 24px); the lists' gap-1 keeps the old 32px rhythm
const linkCls = 'inline-block py-1 text-mut transition-colors hover:text-fg';
const headCls = 'm-0 text-lg font-semibold';

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-[1280px] px-6 pt-16 pb-10">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-10">
          <div>
            <div className="title-grad inline-block text-xl leading-[1.3] font-bold">{site.name}</div>
            <p className="mt-4 text-mut">{t.tagline}</p>
            <div className="mt-6 flex flex-col gap-1 text-sm text-mut">
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 py-1 transition-colors hover:text-fg">
                <Icon name="mail" className="flex-none text-fg" />
                <span className="min-w-0 [overflow-wrap:anywhere]">{site.email}</span>
              </a>
              <span className="flex items-center gap-3 py-1">
                <Icon name="pin" className="text-fg" />
                {site.location}
              </span>
            </div>
          </div>
          <div>
            <h3 className={headCls}>{t.fNav}</h3>
            <ul className="mt-4 flex list-none flex-col gap-1 p-0">
              {PAGES.map((p) => (
                <li key={p.key}>
                  <Link href={p.href} className={linkCls}>{t.nav[p.key]}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={headCls}>{t.fCv}</h3>
            <ul className="mt-4 flex list-none flex-col gap-1 p-0">
              <li><a href={site.cv.es} target="_blank" rel="noopener" className={linkCls}>{t.cvEs}</a></li>
              <li><a href={site.cv.en} target="_blank" rel="noopener" className={linkCls}>{t.cvEn}</a></li>
            </ul>
          </div>
          <div>
            <h3 className={headCls}>{t.fConnect}</h3>
            <div className="mt-4 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="grid size-9 place-items-center rounded-full bg-mut50 text-mut transition-colors hover:bg-pri10 hover:text-fg"
                >
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-line pt-8 text-center">
          <p className="m-0 text-sm text-mut">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

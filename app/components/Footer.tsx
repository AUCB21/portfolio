'use client';

import { siteConfig, ui } from '@/lib/data';
import { useLocale } from './LocaleProvider';

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLocale();

  return (
    <footer className="py-8 px-6 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-2 text-center text-sm text-zinc-400 dark:text-zinc-500">
        <span>© {year} {siteConfig.name}</span>
        <a
          href="#hero"
          className="font-mono text-xs uppercase tracking-wider text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          {t(ui.footer.top)}
        </a>
      </div>
    </footer>
  );
}

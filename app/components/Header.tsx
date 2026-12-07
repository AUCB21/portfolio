'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { useLocale } from './LocaleProvider';
import { PAGES, site } from '@/lib/data';

function ThemeIcons({ size }: { size: number }) {
  // Pure CSS (dark: variant) so the icon is right on first paint, before the theme is known to JS.
  return (
    <>
      <Icon name="sun" size={size} className="col-start-1 row-start-1 scale-100 rotate-0 transition-transform duration-450 ease-in-out dark:-rotate-90 dark:scale-0" />
      <Icon name="moon" size={size} className="col-start-1 row-start-1 scale-0 rotate-90 transition-transform duration-450 ease-in-out dark:scale-100 dark:rotate-0" />
    </>
  );
}

export function Header() {
  const pathname = usePathname();
  const { locale, t, toggle } = useLocale();
  const { resolvedTheme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const linksRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);

  const activeIndex = PAGES.findIndex((p) => p.href === pathname);
  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

  const placeIndicator = useCallback(() => {
    const ind = indRef.current;
    if (!ind) return;
    const active = linksRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) {
      ind.style.opacity = '0';
      return;
    }
    ind.style.width = `${active.offsetWidth}px`;
    ind.style.transform = `translateX(${active.offsetLeft}px)`;
    ind.style.opacity = '1';
  }, []);

  // Labels change width with the language, so re-measure on pathname and locale.
  useEffect(placeIndicator, [placeIndicator, pathname, locale]);

  useEffect(() => {
    document.fonts?.ready.then(placeIndicator);
    window.addEventListener('resize', placeIndicator);
    return () => window.removeEventListener('resize', placeIndicator);
  }, [placeIndicator]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onNav = (href: string) => (e: React.MouseEvent) => {
    if (href === pathname) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const langPill = (
    <span className="flex items-center gap-1 text-xs font-semibold tracking-[.02em]">
      <span className={locale === 'es' ? 'text-fg' : 'text-mut'}>ES</span>
      <span className="text-line">/</span>
      <span className={locale === 'en' ? 'text-fg' : 'text-mut'}>EN</span>
    </span>
  );

  return (
    <>
      {/* Desktop: floating pill */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 hidden justify-center px-4 lg:flex">
        <nav
          aria-label={t.navLabel}
          data-scrolled={scrolled}
          className="glass nav-top pointer-events-auto grid w-full max-w-[1000px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-3"
        >
          <Link href="/" onClick={onNav('/')} className="title-grad justify-self-start pl-3.5 text-xl font-bold tracking-[-0.02em]">
            {site.initials}
          </Link>
          <div ref={linksRef} className="relative flex items-center gap-0.5">
            <span
              ref={indRef}
              aria-hidden="true"
              className="absolute top-0 left-0 h-9 w-0 rounded-full bg-pri10 opacity-0 transition-[transform,width,opacity] duration-[550ms,550ms,200ms] ease-[cubic-bezier(.3,1.3,.5,1)]"
            />
            {PAGES.map((p, i) => (
              <Link
                key={p.key}
                href={p.href}
                onClick={onNav(p.href)}
                aria-current={i === activeIndex ? 'page' : undefined}
                className={`relative z-10 flex h-9 items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap transition-colors hover:text-fg ${i === activeIndex ? 'text-fg' : 'text-mut'}`}
              >
                {t.nav[p.key]}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-1 justify-self-end">
            <button onClick={toggle} aria-label={t.langLabel} className="flex h-9 cursor-pointer items-center rounded-full px-2.5 transition-colors hover:bg-mutbg">
              {langPill}
            </button>
            <button onClick={toggleTheme} aria-label={t.themeLabel} className="grid size-9 cursor-pointer place-items-center rounded-full transition-colors hover:bg-mutbg">
              <ThemeIcons size={18} />
            </button>
            <a href={site.cv[locale]} target="_blank" rel="noopener" className="btn nav-btn ml-1 border border-line bg-pri10 px-4 whitespace-nowrap text-fg hover:bg-mutbg">
              <Icon name="download" />
              {t.cv}
            </a>
          </div>
        </nav>
      </header>

      {/* Below lg: bottom tab bar + overflow menu */}
      <div className="lg:hidden">
        {/* Native popover: Escape, light dismiss and focus return come from the browser. display is only set by open:, because a plain flex class would defeat its closed display:none. */}
        <div
          id="more-menu"
          popover="auto"
          aria-label={t.menuLabel}
          onToggle={(e) => setMenu(e.newState === 'open')}
          className="glass nav-pop top-auto right-4 bottom-[calc(84px+env(safe-area-inset-bottom))] left-auto m-0 w-[min(240px,calc(100vw-32px))] origin-bottom-right translate-y-2 scale-[0.96] flex-col gap-1 overflow-visible rounded-3xl p-2 text-fg opacity-0 transition-[opacity,scale,translate,display,overlay] transition-discrete duration-300 open:flex open:translate-y-0 open:scale-100 open:opacity-100 starting:open:translate-y-2 starting:open:scale-[0.96] starting:open:opacity-0"
        >
          <button onClick={toggle} aria-label={t.langLabel} className="flex h-11 cursor-pointer items-center justify-between rounded-xl px-3.5 text-[15px] font-medium transition-colors hover:bg-mutbg">
            <span>{t.langLabel}</span>
            {langPill}
          </button>
          <button onClick={toggleTheme} aria-label={t.themeLabel} className="flex h-11 cursor-pointer items-center justify-between rounded-xl px-3.5 text-[15px] font-medium transition-colors hover:bg-mutbg">
            <span>{t.themeLabel}</span>
            <span className="grid size-5 place-items-center">
              <ThemeIcons size={18} />
            </span>
          </button>
          <a href={site.cv[locale]} target="_blank" rel="noopener" className="btn btn-pri mt-1 h-11 justify-center rounded-xl">
            <Icon name="download" />
            {t.cv}
          </a>
        </div>

        <div className="pointer-events-none fixed inset-x-0 bottom-[calc(12px+env(safe-area-inset-bottom))] z-50 flex justify-center gap-2 px-4">
          <nav aria-label={t.navLabel} className="glass nav-dock pointer-events-auto relative grid h-15 max-w-110 flex-1 grid-cols-4 rounded-full p-1">
            <span
              aria-hidden="true"
              style={{ transform: `translateX(${Math.max(0, activeIndex) * 100}%)` }}
              className="absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/4)] rounded-full bg-pri10 transition-transform duration-[550ms] ease-[cubic-bezier(.3,1.3,.5,1)]"
            />
            {PAGES.map((p, i) => (
              <Link
                key={p.key}
                href={p.href}
                onClick={onNav(p.href)}
                aria-current={i === activeIndex ? 'page' : undefined}
                className={`relative z-10 flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] leading-[1.2] font-medium whitespace-nowrap transition-colors [-webkit-tap-highlight-color:transparent] ${i === activeIndex ? 'text-fg' : 'text-mut'}`}
              >
                <Icon name={p.icon} size={20} />
                <span className="max-w-full truncate">{t.nav[p.key]}</span>
              </Link>
            ))}
          </nav>
          <button
            popoverTarget="more-menu"
            aria-label={t.menuLabel}
            aria-expanded={menu}
            className="glass nav-dock pointer-events-auto grid size-15 flex-none cursor-pointer place-items-center rounded-full text-fg [-webkit-tap-highlight-color:transparent]"
          >
            <Icon name={menu ? 'x' : 'more'} size={20} />
          </button>
        </div>
      </div>
    </>
  );
}

'use client';

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { T, type Dict, type Locale, type Pair } from '@/lib/data';

const KEY = 'acb-lang';

// localStorage as an external store: the server renders Spanish, the client adopts the saved choice after hydration.
const subscribe = (cb: () => void) => {
  window.addEventListener('storage', cb);
  return () => window.removeEventListener('storage', cb);
};
const getSnapshot = (): Locale => (localStorage.getItem(KEY) === 'en' ? 'en' : 'es');
const getServerSnapshot = (): Locale => 'es';

type Ctx = { locale: Locale; t: Dict; pick: (p: Pair) => string; toggle: () => void };
const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggle = () => {
    localStorage.setItem(KEY, locale === 'es' ? 'en' : 'es');
    window.dispatchEvent(new Event('storage')); // the native event only fires in other tabs
  };

  const value: Ctx = { locale, t: T[locale], pick: (p) => p[locale === 'es' ? 0 : 1], toggle };
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used inside <LocaleProvider>');
  return ctx;
}

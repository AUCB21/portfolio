'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useLocale } from './LocaleProvider';
import type { Project } from '@/lib/data';

type Shot = NonNullable<Project['shot']>;

/** Traffic light. Only dots given an onClick are interactive; the rest are decoration. */
function Dot({ color, glyph, label, onClick }: { color: string; glyph: string; label: string; onClick?: () => void }) {
  const base = `relative size-3 rounded-full ${color}`;
  if (!onClick) return <span aria-hidden="true" className={base} />;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      // the ::after grows the hit area to 24px (WCAG 2.5.8) without changing the 12px dot; the bar's gap-3 keeps neighbours from overlapping
      className={`${base} group/dot cursor-pointer after:absolute after:-inset-1.5 after:content-[''] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-bg focus-visible:outline-none`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center text-[9px] leading-none font-bold text-black/60 opacity-0 transition-opacity group-hover/dot:opacity-100 group-focus-visible/dot:opacity-100"
      >
        {glyph}
      </span>
    </button>
  );
}

function WindowBar({ url, onClose, onMinimize, onExpand, minimized }: {
  url: string;
  onClose?: () => void;
  onMinimize?: () => void;
  onExpand?: () => void;
  minimized?: boolean;
}) {
  const { t } = useLocale();
  return (
    <div className="grid h-8 flex-none grid-cols-[1fr_auto_1fr] items-center gap-2 bg-mut40 px-4">
      <div className="flex gap-3">
        <Dot color="bg-[#ef4444]" glyph="×" label={t.winClose} onClick={onClose} />
        <Dot color="bg-[#eab308]" glyph="−" label={minimized ? t.winRestore : t.winMin} onClick={onMinimize} />
        <Dot color="bg-[#22c55e]" glyph="+" label={t.winExpand} onClick={onExpand} />
      </div>
      <span className="min-w-0 truncate text-xs font-medium text-mut">{url}</span>
      <span />
    </div>
  );
}

/** Expanded view: a native modal <dialog>, so focus trapping, Escape and focus return come for free. */
function Lightbox({ shot, alt, onClose }: { shot: Shot; alt: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={alt}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} // a click on the backdrop targets the dialog itself
      className="page-in m-auto max-h-[calc(100dvh-32px)] w-[min(1100px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-line bg-bg p-0 text-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm open:flex"
    >
      <div className="border-b border-line">
        <WindowBar url={shot.url} onClose={() => ref.current?.close()} />
      </div>
      <div className="min-h-0 overflow-auto">
        <Image src={shot.src} alt={alt} width={shot.w} height={shot.h} sizes="(min-width: 1132px) 1100px, 100vw" className="block h-auto w-full" />
      </div>
    </dialog>
  );
}

/** Project preview in a browser-window frame. Yellow minimizes it to the title bar; green, or the screenshot itself, expands it. */
export function PreviewWindow({ shot, alt, preload }: { shot: Shot; alt: string; preload?: boolean }) {
  const { t } = useLocale();
  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div className="flex-none border-b border-line bg-mut50">
        <WindowBar url={shot.url} onMinimize={() => setMinimized((m) => !m)} minimized={minimized} onExpand={() => setExpanded(true)} />
        {/* grid-rows 1fr <-> 0fr animates height without measuring anything in JS; inert keeps the collapsed screenshot out of the tab order */}
        <div
          inert={minimized}
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${minimized ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'}`}
        >
          <div className="min-h-0 overflow-hidden">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label={`${t.winExpand}: ${alt}`}
              className="relative block h-40 w-full cursor-zoom-in border-t border-line focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:outline-none"
            >
              <Image
                src={shot.src}
                alt=""
                fill
                preload={preload}
                sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </div>
        </div>
      </div>
      {expanded && <Lightbox shot={shot} alt={alt} onClose={() => setExpanded(false)} />}
    </>
  );
}

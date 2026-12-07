'use client';

import { useEffect, useRef } from 'react';

/** Trailing ring that grows over interactive elements. Only on fine pointers; the native cursor stays. */
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el || !matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cx = -100, cy = -100, tx = -100, ty = -100, cs = 1, ts = 1;
    let shown = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        cx = tx;
        cy = ty;
        shown = true;
      }
      const target = e.target instanceof Element ? e.target : null;
      ts = target?.closest('a,button,input,textarea,select,label') ? 1.6 : 1;
      if (!raf) raf = requestAnimationFrame(loop); // the loop sleeps once the ring has caught up
    };
    const onLeave = () => {
      shown = false;
      el.style.opacity = '0';
    };
    const loop = () => {
      if (shown) {
        cx += (tx - cx) * 0.2;
        cy += (ty - cy) * 0.2;
        cs += (ts - cs) * 0.2;
        el.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${cs})`;
        el.style.opacity = '1';
      }
      const settled = Math.abs(tx - cx) < 0.1 && Math.abs(ty - cy) < 0.1 && Math.abs(ts - cs) < 0.01;
      raf = !shown || settled ? 0 : requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-100 -mt-3.5 -ml-3.5 size-7 rounded-full border-[1.5px] border-white opacity-0 mix-blend-difference transition-opacity duration-250"
    />
  );
}

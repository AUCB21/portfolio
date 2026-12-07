import type { CSSProperties } from 'react';

/** Stagger delay for the .rise / .zoom / .card-in animations (seconds). */
export const delay = (s: number) => ({ '--d': `${s}s` }) as CSSProperties;

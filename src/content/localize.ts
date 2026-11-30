import type { CardData } from './types';
import type { Lang } from '../i18n';

/** Text-only overlay for a card: same shape as the card, every field optional. Arrays merge by index. */
export type Overlay<T> = T extends string
  ? string
  : T extends (infer U)[]
    ? Overlay<U>[]
    : T extends object
      ? { [K in keyof T]?: Overlay<T[K]> }
      : never;

export type CardOverlay = Overlay<CardData>;
export type Translations = Record<string, CardOverlay>;

/** A card written in both languages side by side. */
export interface Bi { en: CardData; pl: CardOverlay }

/**
 * Polish typesetting: a one-letter word (w, z, i, a, o, u…) must not end a line,
 * so glue it to the next word with a no-break space.
 */
export function polishNbsp(s: string) {
  return s.replace(/(^|[\s(„])([aiouwzAIOUWZ])\s+/g, '$1$2 ');
}

function merge<T>(base: T, over: unknown, fix: (s: string) => string): T {
  if (over === undefined || over === null) return base;
  if (typeof base === 'string') return (typeof over === 'string' ? fix(over) : base) as T;
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return base;
    return base.map((b, i) => merge(b, over[i], fix)) as T;
  }
  if (typeof base === 'object') {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) {
      out[k] = k in out ? merge(out[k], v, fix) : v;
    }
    return out as T;
  }
  return base;
}

export function localize(cards: CardData[], lang: Lang, pl: Translations): CardData[] {
  if (lang === 'en') return cards;
  return cards.map((c) => {
    const o = pl[c.id];
    if (!o && import.meta.env.DEV) console.warn(`No Polish text for card ${c.id}`);
    const out = o ? merge(c, o, polishNbsp) : c;
    // Sources stay as English article titles so they are exact; say so.
    return { ...out, source: out.source.replace(/^Wikipedia:/, 'Wikipedia (ang.):') };
  });
}

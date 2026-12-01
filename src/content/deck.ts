import type { CardData } from './types';
import type { Lang } from '../i18n';
import enUrl from './gen/en.json?url';
import plUrl from './gen/pl.json?url';

/**
 * The cards in the reader's language. Each language is its own file (built by `npm run check`),
 * so English readers never download the Polish text and vice versa.
 * `allCards` is set before the app starts, and swapped when the language changes.
 */
export let allCards: CardData[] = [];

const urls: Record<Lang, string> = { en: enUrl, pl: plUrl };
/** Must match the runtime cache name in vite.config.ts. */
export const DECK_CACHE = 'histo-decks';

const cache: Partial<Record<Lang, CardData[]>> = {};

export async function loadDeck(lang: Lang): Promise<CardData[]> {
  if (!cache[lang]) {
    const res = await fetch(urls[lang]);
    if (!res.ok) throw new Error(`deck ${lang}: ${res.status}`);
    cache[lang] = (await res.json()) as CardData[];
    keepOffline(urls[lang]);
  }
  allCards = cache[lang]!;
  return allCards;
}

/** On the very first visit the service worker isn't in control yet, so store the deck ourselves. */
function keepOffline(url: string) {
  try {
    if (!('caches' in window)) return;
    void caches.open(DECK_CACHE)
      .then(async (c) => { if (!(await c.match(url))) await c.add(url); })
      .catch(() => {});
  } catch { /* private mode etc.: online only */ }
}

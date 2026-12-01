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

/** Started by an inline script in index.html before any JavaScript bundle loads (see vite.config.ts). */
declare global {
  interface Window { __histoDeck?: { lang: Lang; url: string; p: Promise<CardData[]> } }
}

async function fetchDeck(lang: Lang): Promise<CardData[]> {
  const early = typeof window !== 'undefined' ? window.__histoDeck : undefined;
  if (early && early.lang === lang && early.url === urls[lang]) {
    window.__histoDeck = undefined; // use it once; a later language switch fetches normally
    try { return await early.p; } catch { /* fall through and try again */ }
  }
  const res = await fetch(urls[lang]);
  if (!res.ok) throw new Error(`deck ${lang}: ${res.status}`);
  return (await res.json()) as CardData[];
}

export async function loadDeck(lang: Lang): Promise<CardData[]> {
  if (!cache[lang]) {
    cache[lang] = await fetchDeck(lang);
    keepOffline(urls[lang], cache[lang]!);
  }
  allCards = cache[lang]!;
  return allCards;
}

/** On the very first visit the service worker isn't in control yet, so store the deck ourselves. */
function keepOffline(url: string, deck: CardData[]) {
  try {
    if (!('caches' in window)) return;
    // store the copy we already have instead of downloading the file a second time
    const body = () => new Response(JSON.stringify(deck), { headers: { 'Content-Type': 'application/json' } });
    void caches.open(DECK_CACHE)
      .then(async (c) => { if (!(await c.match(url))) await c.put(url, body()); })
      .catch(() => {});
  } catch { /* private mode etc.: online only */ }
}

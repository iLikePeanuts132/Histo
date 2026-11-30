import type { CardData, EraId } from '../types';
import type { Bi, Translations } from '../localize';
import { pl as plBase } from './pl';
import { wwi } from './wwi';
import { interwar } from './interwar';
import { wwii } from './wwii';
import { earlycw } from './earlycw';
import { decol } from './decol';
import { sixties } from './sixties';
import { latecw } from './latecw';
import { nineties } from './nineties';
import { noughties } from './noughties';
import { crash } from './crash';
import { today } from './today';
import { more } from './more/index';

const ORDER: EraId[] = ['wwi', 'interwar', 'wwii', 'earlycw', 'decol', 'sixties', 'latecw', 'nineties', 'noughties', 'crash', 'today'];
const base: CardData[] = [
  ...wwi, ...interwar, ...wwii, ...earlycw, ...decol, ...sixties,
  ...latecw, ...nineties, ...noughties, ...crash, ...today,
];
const extra: Bi[] = more;

/** Years for the original cards (new cards carry their own `y`). */
const baseYears: Record<string, number> = {
  'wwi-sarajevo': 1914.49, 'wwi-truefalse': 1916, 'wwi-western-front': 1917,
  'interwar-vistula': 1920.6, 'interwar-hyperinflation': 1923.85, 'interwar-no-majority': 1933.08,
  'wwii-westerplatte': 1939.67, 'wwii-timeline': 1939.7, 'wwii-atom-quiz': 1945.6,
  'earlycw-airlift': 1948.5, 'earlycw-space-race': 1957.76,
  'decol-ghana-quiz': 1957.17, 'decol-year-of-africa': 1960,
  'sixties-cuba-timeline': 1962.8, 'sixties-apollo-memory': 1969.55,
  'latecw-gdansk': 1980.6, 'latecw-senate-quiz': 1989.42,
  'nineties-web': 1993.33, 'nineties-which-first': 1995,
  'noughties-eu-quiz': 2004.33, 'noughties-iphone': 2007.5,
  'crash-lehman': 2008.7, 'crash-green-island': 2009.5,
  'today-crimea-quiz': 2014.2, 'today-brexit': 2016.47,
};
for (const c of base) c.y ??= baseYears[c.id];

/** All cards: grouped by era (in era order), then by year inside each era. */
export const allCards: CardData[] = ORDER.flatMap((era) =>
  [...base, ...extra.map((b) => b.en)]
    .filter((c) => c.era === era)
    .map((c, i) => ({ c, i }))
    .sort((a, b) => (a.c.y ?? 0) - (b.c.y ?? 0) || a.i - b.i)
    .map(({ c }) => c),
);

/** Polish text for every card. */
export const pl: Translations = { ...plBase, ...Object.fromEntries(extra.map((b) => [b.en.id, b.pl])) };

if (import.meta.env.DEV) {
  const ids = new Set<string>();
  for (const c of allCards) {
    if (ids.has(c.id)) console.error(`Duplicate card id: ${c.id}`);
    ids.add(c.id);
  }
}

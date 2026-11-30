import type { CardData } from '../types';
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

/** All cards, in chronological era order. Add new cards to the era files. */
export const allCards: CardData[] = [
  ...wwi, ...interwar, ...wwii, ...earlycw, ...decol, ...sixties,
  ...latecw, ...nineties, ...noughties, ...crash, ...today,
];

if (import.meta.env.DEV) {
  const ids = new Set<string>();
  for (const c of allCards) {
    if (ids.has(c.id)) console.error(`Duplicate card id: ${c.id}`);
    ids.add(c.id);
  }
}

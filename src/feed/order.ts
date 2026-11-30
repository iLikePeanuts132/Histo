import type { CardData } from '../content/types';
import { allCards } from '../content/cards';

const byId = new Map(allCards.map((c) => [c.id, c]));

/**
 * Fisher–Yates shuffle, then one smoothing pass so two cards of the same type
 * (two quizzes) or the same era rarely sit next to each other.
 */
export function shuffleIds(ids: string[]): string[] {
  const out = [...ids];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  const clash = (a?: string, b?: string) => {
    const x = a ? byId.get(a) : undefined, y = b ? byId.get(b) : undefined;
    return !!x && !!y && (x.type === y.type || x.era === y.era);
  };
  for (let i = 1; i < out.length; i++) {
    if (!clash(out[i - 1], out[i])) continue;
    // swap in the nearest later card that fits between its neighbours
    for (let k = i + 1; k < out.length; k++) {
      if (!clash(out[i - 1], out[k]) && !clash(out[k], out[i + 1])) {
        [out[i], out[k]] = [out[k], out[i]];
        break;
      }
    }
  }
  return out;
}

/**
 * Bring a saved order up to date with the current deck: drop cards that no longer
 * exist, and scatter any new cards into random positions.
 */
export function reconcileOrder(saved: string[], ids: string[]): string[] {
  const have = new Set(ids);
  const out = saved.filter((id) => have.has(id));
  const known = new Set(out);
  const fresh = shuffleIds(ids.filter((id) => !known.has(id)));
  for (const id of fresh) out.splice(Math.floor(Math.random() * (out.length + 1)), 0, id);
  return out;
}

/** The deck in the order the reader chose. */
export function arrange(cards: CardData[], mode: 'shuffled' | 'chronological', order: string[]): CardData[] {
  if (mode === 'chronological' || !order.length) return cards;
  const map = new Map(cards.map((c) => [c.id, c]));
  return order.map((id) => map.get(id)).filter((c): c is CardData => !!c);
}

import { createContext, useContext } from 'react';
import type { CardData } from '../content/types';
import { centerOf, useGame } from './store';
import { sfx } from './sound';

/** Which slot of the feed a card is rendered in (a card can come back as a "second chance"). */
export interface CardInstance {
  instance: string;  // unique per slot, e.g. "wwii-atom-quiz" or "wwii-atom-quiz#r1"
  golden: boolean;
  repeat: boolean;
  onThisDay?: boolean; // shown first because its date is today's day and month
}
export const CardInstanceCtx = createContext<CardInstance>({ instance: '', golden: false, repeat: false });

/** What cards call when the reader does something worth rewarding. */
export function useCardGame(card: CardData) {
  const inst = useContext(CardInstanceCtx);
  const answer = useGame((s) => s.answer);
  const reward = useGame((s) => s.reward);
  return {
    ...inst,
    answer(correct: boolean, el?: Element | null, amount?: number, sub = '') {
      const item = /^:i(\d+)$/.exec(sub);
      answer(card, inst.instance + sub, correct, centerOf(el), inst.golden, amount, item ? Number(item[1]) : undefined);
      if (!card.sober) { if (correct) sfx.good(); else sfx.bad(); }
    },
    reward(kind: string, amount: number, el?: Element | null) {
      reward(`${inst.instance}:${kind}`, amount, centerOf(el), inst.golden, card.sober);
      if (!card.sober) sfx.good();
    },
  };
}

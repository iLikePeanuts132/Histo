import type { CardData } from '../content/types';

export const cardTitle = (c: CardData) =>
  'headline' in c ? c.headline : 'claim' in c ? c.claim : 'question' in c ? c.question : '';

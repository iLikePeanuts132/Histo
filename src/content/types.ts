export type EraTheme = 'wwi' | 'wwii' | 'latecw';

/** Extra pages you reach by swiping sideways on a card. */
export interface ContextPage {
  label: string;          // e.g. "What happened"
  paras: string[];
  facts?: { k: string; v: string }[]; // small key/value strip
}

export interface StoryCardData {
  id: string;
  type: 'story';
  theme: EraTheme;
  kicker: string;          // place
  headline: string;        // names the event
  lines: string[];         // the hook
  date: string;
  source: string;
  more: ContextPage[];
}

export type CardData = StoryCardData;

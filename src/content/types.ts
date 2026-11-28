export type EraTheme = 'wwi' | 'wwii' | 'latecw';

export interface StoryCardData {
  id: string;
  type: 'story';
  theme: EraTheme;
  kicker: string;
  headline: string;
  lines: string[];
  date: string;
  source: string;
}

export type CardData = StoryCardData;

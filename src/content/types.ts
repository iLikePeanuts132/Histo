export type EraId =
  | 'wwi' | 'interwar' | 'wwii' | 'earlycw' | 'decol' | 'sixties'
  | 'latecw' | 'nineties' | 'noughties' | 'crash' | 'today';

/** Visual theme. Several eras can share one until Stage 3 gives each its own. */
export type ThemeId = 'newsprint' | 'poster' | 'constructivist' | 'editorial';

export interface Era {
  id: EraId;
  name: string;
  years: string;
  theme: ThemeId;
  paper: string; // Safari bar colour + page background
}

/** Extra pages reached by swiping sideways on a card. */
export interface ContextPage {
  label: string;
  paras: string[];
  facts?: { k: string; v: string }[];
}

interface Base {
  id: string;
  era: EraId;
  kicker: string;   // place or topic, shown top-left
  source: string;
  sober?: boolean;  // tragedies: no wit, no rewards
  more?: ContextPage[];
}

export interface StoryCardData extends Base {
  type: 'story';
  headline: string;
  lines: string[];
  date: string;
}

export interface ReallyCardData extends Base {
  type: 'really';
  claim: string;       // the surprising statement
  verdict: string;     // stamp text, e.g. "True"
  explain: string[];
  date?: string;
}

export interface MapFrame {
  label: string;       // e.g. "Sept 1914"
  caption: string;
  line: [number, number][]; // [lon, lat] points of the front / border
  tone?: 'ink' | 'accent';
}
export interface MapCardData extends Base {
  type: 'map';
  headline: string;
  base: 'westernFront';
  frames: MapFrame[];
}

export interface TimelineEvent { date: string; t: number; title: string; text: string }
export interface TimelineCardData extends Base {
  type: 'timeline';
  headline: string;
  start: number;  // decimal years, e.g. 1939.67
  end: number;
  events: TimelineEvent[];
}

export interface NumbersCardData extends Base {
  type: 'numbers';
  value: number;
  decimals?: number;
  prefix?: string;
  unit: string;      // printed under/next to the number
  headline: string;  // what the number is
  lines: string[];
  date: string;
}

export interface ChainLink { date: string; text: string }
export interface ChainCardData extends Base {
  type: 'chain';
  headline: string;
  links: ChainLink[];
}

export interface QuizCardData extends Base {
  type: 'quiz';
  question: string;
  options: string[];
  answer: number;     // index into options
  explain: string;
}

export interface SwipeItem { text: string; answer: boolean; note: string }
export interface SwipeCardData extends Base {
  type: 'swipe';
  mode: 'truefalse' | 'first';
  headline: string;
  /** truefalse: answer = true/false. first: text is "A | B", answer = true means A came first. */
  items: SwipeItem[];
}

export type CardData =
  | StoryCardData | ReallyCardData | MapCardData | TimelineCardData
  | NumbersCardData | ChainCardData | QuizCardData | SwipeCardData;

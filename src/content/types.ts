export type EraId =
  | 'wwi' | 'interwar' | 'wwii' | 'earlycw' | 'decol' | 'sixties'
  | 'latecw' | 'nineties' | 'noughties' | 'crash' | 'today';

/** Each era has its own theme: the CSS class is `theme-<era id>`. */
export interface Era {
  id: EraId;
  name: string;
  years: string;
  paper: string; // Safari bar colour + page background
  style: string; // one-line description of the look, for the era intro
}

/** Extra pages: swiped to sideways on phones, shown in a side column on wide screens. */
export interface ContextPage {
  label: string;
  paras: string[];
  facts?: { k: string; v: string }[];
}

/** Where it happened, for the globe. Modern coordinates. */
export interface Place {
  name: string;
  at: [number, number]; // [lon, lat]
}

interface Base {
  id: string;
  era: EraId;
  kicker: string;   // place or topic, shown top-left
  source: string;
  sober?: boolean;  // tragedies: no wit, no rewards
  y?: number;       // year (decimal ok) for ordering inside an era
  where?: Place;
  more?: ContextPage[];
  /** Exact day ('YYYY-MM-DD') when the English date is a single day; set by `npm run check`, for "On this day". */
  onDay?: string;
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
  start: number;  // decimal years (1939.67) or any linear unit, e.g. days
  end: number;
  /** Labels under the track. Defaults to whole years between start and end. */
  ticks?: { t: number; label: string }[];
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

import { create } from 'zustand';
import type { CardData, EraId } from '../content/types';
import { allCards } from '../content/deck';
import { storage } from '../lib/storage';
import { reconcileOrder, shuffleIds } from '../feed/order';

/* ───────── tuning ───────── */
export const XP = { view: 5, correct: 15, tried: 5, reveal: 5, chain: 10, timeline: 10, swipeItem: 10 };
export const GOLDEN_CHANCE = 1 / 12;
export const GOLDEN_MULT = 3;
export const REPEAT_LATER_MS = 24 * 60 * 60 * 1000; // wrong answers come back a day later too
export const comboMult = (c: number) => (c >= 5 ? 2 : c >= 3 ? 1.5 : 1);
export const flameTier = (s: number) => (s >= 30 ? 4 : s >= 7 ? 3 : s >= 3 ? 2 : 1);

const eraTotals = allCards.reduce<Partial<Record<EraId, number>>>((m, c) => ((m[c.era] = (m[c.era] ?? 0) + 1), m), {});
const eraOf = Object.fromEntries(allCards.map((c) => [c.id, c.era])) as Record<string, EraId>;

/* ───────── types ───────── */
type Flags = Record<string, 1>;

interface Saved {
  xp: number;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  seen: Flags;                          // card ids ever viewed
  paid: Flags;                          // reward keys already paid out
  likes: Flags;
  saved: Record<string, number>;        // bookmarks: id -> time saved
  badges: Partial<Record<EraId, number>>;
  bestCombo: number;
  review: Record<string, number>;       // got it wrong: id -> when it is due again
  missed: Record<string, number[]>;     // swipe cards: which statements were wrong, for the second chance
  sound: boolean;
  feedMode: FeedMode;                   // shuffled (default) or chronological
  order: string[];                      // the persisted shuffled order (card ids)
  lastCard: string | null;              // where the reader was, for "continue"
  dailyGoal: number;                    // cards a day
  day: { d: string; ids: Flags; done: boolean }; // today's cards, and whether the goal was celebrated
  freezes: number;                      // streak freezes held (0 or 1): earned every 7 days of streak
  calm: boolean;                        // calm mode: no bursts, pops, stamps or print-in motion
}

export type FeedMode = 'shuffled' | 'chronological';

export interface Pop { id: number; text: string; x: number; y: number; kind: 'xp' | 'big' }
export type Toast = { kind: 'streak'; n: number; saved?: boolean; earned?: boolean } | { kind: 'goal'; n: number } | { kind: 'review' } | null;

interface Session {
  sessionXp: number;
  sessionSeen: string[];
  combo: number;
  sessionBestCombo: number;
  startedAt: number;
  golden: Flags;
  pops: Pop[];
  comboShow: { n: number; key: number } | null;
  flash: number;                 // increments to trigger a full-card flash
  toast: Toast;
  badgeReveal: EraId | null;
  sheet: null | 'progress' | 'collection' | 'settings' | 'about';
  repeatNow: string[];           // ids the feed should re-insert soon
  activeEra: EraId;
  jumpTo: string | null;         // card id the feed should scroll to
  resumeFrom: string | null;     // last card from a previous visit, while we ask continue / start over
  feedVersion: number;           // bump to rebuild the feed (reshuffle, mode change)
}

interface Actions {
  view: (card: CardData, golden: boolean) => void;
  answer: (card: CardData, instance: string, correct: boolean, at?: Pt, golden?: boolean, amount?: number, item?: number) => void;
  reward: (key: string, amount: number, at?: Pt, golden?: boolean, quiet?: boolean) => void;
  toggleLike: (id: string) => boolean;
  toggleSave: (id: string) => boolean;
  setSound: (on: boolean) => void;
  setCalm: (on: boolean) => void;
  exportData: () => string;
  importData: (json: string) => boolean;
  setDailyGoal: (n: number) => void;
  openSheet: (s: Session['sheet']) => void;
  dismissBadge: () => void;
  clearToast: () => void;
  takeRepeats: () => string[];
  setActiveEra: (e: EraId) => void;
  jump: (id: string | null) => void;
  reset: () => void;
  setFeedMode: (m: FeedMode) => void;
  setOrder: (ids: string[]) => void;
  reshuffle: (ids: string[]) => void;
  setLastCard: (id: string) => void;
  resolveResume: (cont: boolean) => void;
}

export type Pt = { x: number; y: number };
type State = Saved & Session & Actions;

/* ───────── persistence ───────── */
const KEY = 'histo.game.v1';
const blank: Saved = {
  xp: 0, streak: 0, bestStreak: 0, lastDay: null, seen: {}, paid: {}, likes: {}, saved: {},
  badges: {}, bestCombo: 0, review: {}, missed: {}, sound: false,
  feedMode: 'shuffled', order: [], lastCard: null,
  dailyGoal: 5, day: { d: '', ids: {}, done: false }, freezes: 0, calm: false,
};
function load(): Saved {
  try {
    const raw = storage.get(KEY);
    return raw ? { ...blank, ...JSON.parse(raw) } : blank;
  } catch {
    return blank;
  }
}
const savedKeys = Object.keys(blank) as (keyof Saved)[];

/** Read a backup file. Unknown keys are dropped; each kept key must have the same type as the default. */
function parseBackup(json: string): Saved | null {
  try {
    const f = JSON.parse(json);
    const d = f && f.app === 'histo' && f.data && typeof f.data === 'object' ? f.data : null;
    if (!d || typeof d.xp !== 'number') return null;
    const out = { ...blank } as Record<string, unknown>;
    for (const k of savedKeys) {
      const v = d[k], def = blank[k];
      if (v === undefined) continue;
      const kind = (x: unknown) => (x === null ? 'null' : Array.isArray(x) ? 'array' : typeof x);
      if (kind(v) === kind(def) || (def === null && typeof v === 'string')) out[k] = v;
    }
    if (out.feedMode !== 'shuffled' && out.feedMode !== 'chronological') out.feedMode = 'shuffled';
    return out as unknown as Saved;
  } catch {
    return null;
  }
}

export const todayKey = () => today();
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);  // calendar days, safe across DST changes
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const FREEZE_EVERY = 7;

function rollGolden(): Flags {
  const g: Flags = {};
  for (const c of allCards) if (!c.sober && Math.random() < GOLDEN_CHANCE) g[c.id] = 1;
  // Debug / demo: ?golden makes the first card golden.
  if (typeof location !== 'undefined' && location.search.includes('golden')) g[allCards[0].id] = 1;
  return g;
}

let popId = 0;
// Pops with no origin (card views) rise from the middle of the card.
const hud = (): Pt => ({ x: window.innerWidth / 2, y: window.innerHeight * 0.34 });

/* ───────── store ───────── */
const initial: Saved = (() => {
  const saved = load();
  const ids = allCards.map((c) => c.id);
  // Shuffle once and keep that order; new cards get scattered in, removed ones dropped.
  const order = saved.order.length ? reconcileOrder(saved.order, ids) : shuffleIds(ids);
  return { ...saved, order };
})();

export const useGame = create<State>()((set, get) => {
  const pop = (text: string, at: Pt | undefined, kind: Pop['kind'] = 'xp') => {
    const p = { id: ++popId, text, kind, ...(at ?? hud()) };
    set((s) => ({ pops: [...s.pops, p] }));
    setTimeout(() => set((s) => ({ pops: s.pops.filter((q) => q.id !== p.id) })), 1100);
  };

  const pay = (key: string, base: number, at?: Pt, golden?: boolean, quiet?: boolean) => {
    const s = get();
    if (s.paid[key]) return 0;
    const amount = Math.round(base * (golden ? GOLDEN_MULT : 1));
    set({ xp: s.xp + amount, sessionXp: s.sessionXp + amount, paid: { ...s.paid, [key]: 1 } });
    if (!quiet && !s.calm) pop(`+${amount}`, at, golden || amount >= 30 ? 'big' : 'xp');
    return amount;
  };

  return {
    ...initial,
    sessionXp: 0,
    sessionSeen: [],
    combo: 0,
    sessionBestCombo: 0,
    startedAt: Date.now(),
    golden: rollGolden(),
    pops: [],
    comboShow: null,
    flash: 0,
    toast: null,
    badgeReveal: null,
    sheet: null,
    repeatNow: [],
    activeEra: allCards[0].era,
    jumpTo: null,
    resumeFrom: initial.lastCard,
    feedVersion: 0,

    view(card, golden) {
      const s = get();
      // daily streak
      const d = today();
      if (s.lastDay !== d) {
        // missed exactly one day with a freeze in hand: the freeze is spent and the streak lives
        const saved = s.lastDay === daysAgo(2) && s.freezes > 0 && s.streak > 0;
        const n = s.lastDay === daysAgo(1) || saved ? s.streak + 1 : 1;
        let freezes = saved ? s.freezes - 1 : s.freezes;
        const earned = n % FREEZE_EVERY === 0 && freezes < 1;
        if (earned) freezes = 1;
        set({ streak: n, bestStreak: Math.max(n, s.bestStreak), lastDay: d, freezes, toast: { kind: 'streak', n, saved, earned } });
      }
      // daily goal: distinct cards today
      const day = s.day.d === d ? s.day : { d, ids: {}, done: false };
      const ids = day.ids[card.id] ? day.ids : { ...day.ids, [card.id]: 1 as const };
      // celebrated on the first non-sober card at or past the goal
      const hit = !day.done && Object.keys(ids).length >= s.dailyGoal && !card.sober;
      if (ids !== s.day.ids || hit) set({ day: { d, ids, done: day.done || hit }, ...(hit ? { toast: { kind: 'goal', n: s.dailyGoal } } : {}) });
      if (!s.sessionSeen.includes(card.id)) set({ sessionSeen: [...get().sessionSeen, card.id] });
      if (s.seen[card.id]) return;
      const seen = { ...s.seen, [card.id]: 1 as const };
      set({ seen });
      pay(`${card.id}:view`, XP.view, undefined, golden, card.sober);
      // era complete?
      const era = card.era;
      const have = Object.keys(seen).filter((id) => eraOf[id] === era).length;
      if (have >= (eraTotals[era] ?? Infinity) && !get().badges[era]) {
        set({ badges: { ...get().badges, [era]: Date.now() } });
        setTimeout(() => set({ badgeReveal: era }), 900);
      }
    },

    answer(card, instance, correct, at, golden, amount, item) {
      const s = get();
      if (item !== undefined) {
        const had = s.missed[card.id] ?? [];
        const now = correct ? had.filter((k) => k !== item) : had.includes(item) ? had : [...had, item];
        const missed = { ...s.missed };
        if (now.length) missed[card.id] = now; else delete missed[card.id];
        set({ missed });
      }
      if (correct) {
        const combo = s.combo + 1;
        const base = (amount ?? XP.correct) * comboMult(combo);
        set({
          combo,
          sessionBestCombo: Math.max(combo, s.sessionBestCombo),
          bestCombo: Math.max(combo, s.bestCombo),
          comboShow: combo >= 2 && !card.sober && !s.calm ? { n: combo, key: Date.now() } : s.comboShow,
          flash: combo >= 5 && !card.sober && !s.calm ? s.flash + 1 : s.flash,
        });
        pay(`${instance}:ok`, base, at, golden, card.sober);
        if (s.review[card.id]) {
          const review = { ...get().review };
          delete review[card.id];
          set({ review });
        }
      } else {
        set({
          combo: 0,
          review: { ...s.review, [card.id]: Date.now() + REPEAT_LATER_MS },
          repeatNow: s.repeatNow.includes(card.id) ? s.repeatNow : [...s.repeatNow, card.id],
        });
        pay(`${instance}:tried`, XP.tried, at, golden, card.sober);
      }
    },

    reward: (key, amount, at, golden, quiet) => { pay(key, amount, at, golden, quiet); },

    toggleLike(id) {
      const likes = { ...get().likes };
      const on = !likes[id];
      if (on) likes[id] = 1; else delete likes[id];
      set({ likes });
      return on;
    },
    toggleSave(id) {
      const saved = { ...get().saved };
      const on = !saved[id];
      if (on) saved[id] = Date.now(); else delete saved[id];
      set({ saved });
      return on;
    },
    setSound: (sound) => set({ sound }),
    setCalm: (calm) => set({ calm }),
    exportData() {
      const st = get();
      const data: Partial<Saved> = {};
      for (const k of savedKeys) (data as Record<string, unknown>)[k] = st[k];
      return JSON.stringify({ app: 'histo', v: 1, at: new Date().toISOString(), data }, null, 1);
    },
    importData(json) {
      const d = parseBackup(json);
      if (!d) return false;
      const ids = allCards.map((c) => c.id);
      const order = d.order.length ? reconcileOrder(d.order, ids) : get().order;
      set((s) => ({ ...d, order, sessionXp: 0, sessionSeen: [], combo: 0, sessionBestCombo: 0, resumeFrom: null, feedVersion: s.feedVersion + 1 }));
      return true;
    },
    setDailyGoal: (dailyGoal) => set((s) => ({ dailyGoal, day: { ...s.day, done: Object.keys(s.day.ids).length >= dailyGoal } })),
    openSheet: (sheet) => set({ sheet }),
    dismissBadge: () => set({ badgeReveal: null }),
    clearToast: () => set({ toast: null }),
    takeRepeats() {
      const r = get().repeatNow;
      if (r.length) set({ repeatNow: [] });
      return r;
    },
    setActiveEra: (activeEra) => set({ activeEra }),
    jump: (jumpTo) => set({ jumpTo, sheet: null }),
    reset() {
      const { sound, feedMode, order, dailyGoal, calm } = get();
      set({ ...blank, sound, feedMode, order, dailyGoal, calm, sessionXp: 0, sessionSeen: [], combo: 0, sessionBestCombo: 0 });
    },
    setFeedMode: (feedMode) => set((s) => ({ feedMode, feedVersion: s.feedVersion + 1, resumeFrom: null })),
    setOrder: (order) => set({ order }),
    reshuffle: (ids) => set((s) => ({ order: shuffleIds(ids), lastCard: null, resumeFrom: null, feedVersion: s.feedVersion + 1 })),
    setLastCard(id) {
      if (get().resumeFrom === null && get().lastCard !== id) set({ lastCard: id });
    },
    resolveResume(cont) {
      const id = get().resumeFrom;
      set({ resumeFrom: null });
      if (cont && id) set({ jumpTo: id });
    },
  };
});

// Save the persistent part whenever it changes (coalesced to one write per frame).
let queued = false;
useGame.subscribe((s) => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    const out: Partial<Saved> = {};
    const st = useGame.getState();
    for (const k of savedKeys) (out as Record<string, unknown>)[k] = st[k];
    storage.set(KEY, JSON.stringify(out));
  });
  void s;
});

export const eraProgress = (seen: Flags, era: EraId) => ({
  have: Object.keys(seen).filter((id) => eraOf[id] === era).length,
  total: eraTotals[era] ?? 0,
});

/** Point at the centre of an element, for pops. */
export const centerOf = (el: Element | null | undefined): Pt | undefined => {
  if (!el) return undefined;
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

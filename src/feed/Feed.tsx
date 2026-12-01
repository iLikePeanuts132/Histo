import { useEffect, useMemo, useRef, useState } from 'react';
import type { CardData, EraId } from '../content/types';
import { eras } from '../content/eras';
import { CardView } from './CardView';
import { RecapCard } from '../cards/RecapCard';
import { EraIntro } from '../cards/EraIntro';
import { useT } from '../i18n';
import { useGame } from '../game/store';
import { CardInstanceCtx } from '../game/cardGame';

const KEEP = 2;                       // cards mounted on each side of the visible one
const VIEW_MS = 2000;                 // on screen this long = "viewed"
const RECAP_MS = typeof location !== 'undefined' && location.search.includes('recap') ? 60_000 : 15 * 60_000;

type Item =
  | { kind: 'card'; key: string; id: string; repeat: boolean; today?: boolean }
  | { kind: 'recap'; key: string }
  | { kind: 'intro'; key: string; era: EraId };

/** Today as 'MM-DD' (local time). `?onthisday=10-01` pretends it's another day, for testing. */
function onThisDayKey(): string {
  const forced = typeof location !== 'undefined' ? /[?&]onthisday=(\d\d-\d\d)/.exec(location.search)?.[1] : undefined;
  if (forced) return forced;
  const d = new Date();
  return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Initial order: today's "on this day" cards, then the base deck, with cards due for review slotted in near the start. */
function initialOrder(cards: CardData[]): Item[] {
  const chrono = useGame.getState().feedMode === 'chronological';
  const items: Item[] = cards.flatMap((c, i): Item[] => {
    const card: Item = { kind: 'card', key: c.id, id: c.id, repeat: false };
    // chronological: each era opens with its title card
    return chrono && cards[i - 1]?.era !== c.era ? [{ kind: 'intro', key: `intro-${c.era}`, era: c.era }, card] : [card];
  });
  // On this day: cards whose exact date falls on today's day and month open the feed. Never a near miss.
  const md = onThisDayKey();
  const today = cards.filter((c) => c.onDay?.slice(5) === md).sort((a, b) => a.onDay!.localeCompare(b.onDay!));
  items.unshift(...today.map((c): Item => ({ kind: 'card', key: `${c.id}#day`, id: c.id, repeat: false, today: true })));
  const review = useGame.getState().review;
  const due = Object.entries(review).filter(([, at]) => at <= Date.now()).map(([id]) => id);
  due.forEach((id, n) => {
    if (!cards.some((c) => c.id === id)) return;
    items.splice(Math.min(items.length, 3 + n * 3), 0, { kind: 'card', key: `${id}#d`, id, repeat: true });
  });
  return items;
}

export function Feed({ cards }: { cards: CardData[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const t = useT();
  const byId = useMemo(() => Object.fromEntries(cards.map((c) => [c.id, c])), [cards]);
  const [items, setItems] = useState<Item[]>(() => initialOrder(cards));
  const golden = useGame((s) => s.golden);
  const repeatNow = useGame((s) => s.repeatNow);
  const jumpTo = useGame((s) => s.jumpTo);
  const activeItem = items[active];
  const activeCard = activeItem?.kind === 'card' ? byId[activeItem.id] : undefined;

  // Which slot fills the screen? Native scroll-snap does the moving; we only observe.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll('[data-index]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // Safari bars + page background take the paper colour of the card on screen; effects follow its era.
  useEffect(() => {
    const era = activeCard?.era ?? (activeItem?.kind === 'intro' ? activeItem.era : useGame.getState().activeEra);
    const colour = eras[era]?.paper ?? '#e9dcc0';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colour);
    document.documentElement.style.backgroundColor = colour;
    document.body.style.backgroundColor = colour;
    if (activeCard) useGame.getState().setActiveEra(activeCard.era);
    // Scrolling on without answering the "welcome back" prompt counts as starting over.
    if (active > 1 && useGame.getState().resumeFrom) useGame.getState().resolveResume(false);
    if (activeCard) useGame.getState().setLastCard(activeCard.id); // remembered for "continue"
  }, [activeCard, active]);

  // A card counts as viewed after a couple of seconds on screen.
  useEffect(() => {
    if (!activeCard || activeItem?.kind !== 'card') return;
    const g = !activeItem.repeat && !activeItem.today && !!golden[activeCard.id];
    const id = setTimeout(() => useGame.getState().view(activeCard, g), VIEW_MS);
    return () => clearTimeout(id);
  }, [activeCard, activeItem, golden]);

  // Spaced repetition: a wrong answer comes back 8–12 cards later.
  useEffect(() => {
    if (!repeatNow.length) return;
    const ids = useGame.getState().takeRepeats();
    setItems((list) => {
      const out = [...list];
      ids.forEach((id, n) => {
        const at = Math.min(out.length, active + 8 + Math.floor(Math.random() * 5) + n * 2);
        out.splice(at, 0, { kind: 'card', key: `${id}#r${Date.now()}${n}`, id, repeat: true });
      });
      return out;
    });
  }, [repeatNow, active]);

  // After ~15 minutes, a recap card slides in right after the next one: a natural place to stop.
  const recapDone = useRef(false);
  useEffect(() => {
    const started = useGame.getState().startedAt;
    const tick = () => {
      if (recapDone.current || document.hidden) return;
      if (Date.now() - started >= RECAP_MS) {
        recapDone.current = true;
        setItems((list) => {
          const out = [...list];
          out.splice(Math.min(out.length, active + 2), 0, { kind: 'recap', key: 'recap' });
          return out;
        });
      }
    };
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, [active]);

  // Jump to a card picked in the Collection.
  useEffect(() => {
    if (!jumpTo) return;
    // the card's own place in the feed, not its "on this day" copy at the top
    const own = items.findIndex((it) => it.kind === 'card' && it.id === jumpTo && !it.today);
    const i = own >= 0 ? own : items.findIndex((it) => it.kind === 'card' && it.id === jumpTo);
    const el = ref.current;
    if (i >= 0 && el) el.scrollTo({ top: i * el.clientHeight, behavior: Math.abs(i - active) > 6 ? 'auto' : 'smooth' });
    useGame.getState().jump(null);
  }, [jumpTo, items, active]);

  // Laptop: arrow keys / Page keys / space move one card.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[role="slider"], input, textarea') || useGame.getState().sheet) return;
      const el = ref.current;
      if (!el) return;
      const down = ['ArrowDown', 'PageDown', ' ', 'j'].includes(e.key);
      const up = ['ArrowUp', 'PageUp', 'k'].includes(e.key);
      if (!down && !up) return;
      e.preventDefault();
      el.scrollTo({ top: (active + (down ? 1 : -1)) * el.clientHeight, behavior: 'smooth' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const next = () => ref.current?.scrollTo({ top: (active + 1) * ref.current.clientHeight, behavior: 'smooth' });

  return (
    <main className="feed" ref={ref}>
      {items.map((it, i) => {
        const near = Math.abs(i - active) <= KEEP;
        if (it.kind === 'intro') {
          return (
            <section key={it.key} className={`slot theme-${it.era}`} data-index={i} data-active={i === active || undefined}
              aria-roledescription="card" aria-label={t.cardOf(i + 1, items.length)}>
              {near && <EraIntro era={it.era} active={i === active} />}
            </section>
          );
        }
        if (it.kind === 'recap') {
          const prev = items[i - 1];
          const era = prev?.kind === 'card' ? byId[prev.id]?.era : 'today';
          return (
            <section key={it.key} className={`slot theme-${era}`} data-index={i} data-active={i === active || undefined}
              aria-roledescription="card" aria-label={t.cardOf(i + 1, items.length)}>
              {near && <RecapCard active={i === active} cards={byId} onNext={next} />}
            </section>
          );
        }
        const card = byId[it.id];
        if (!card) return null;
        const isGolden = !it.repeat && !it.today && !!golden[card.id];
        return (
          <section
            key={it.key}
            className={`slot theme-${card.era}`}
            data-index={i}
            data-active={i === active || undefined}
            aria-roledescription="card"
            aria-label={t.cardOf(i + 1, items.length)}
          >
            {near && (
              <CardInstanceCtx.Provider value={{ instance: it.key, golden: isGolden, repeat: it.repeat, onThisDay: it.today }}>
                <CardView card={card} index={i} total={items.length} active={i === active} />
              </CardInstanceCtx.Provider>
            )}
          </section>
        );
      })}
    </main>
  );
}

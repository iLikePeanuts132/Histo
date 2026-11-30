import { useEffect, useRef, useState } from 'react';
import type { CardData } from '../content/types';
import { eras } from '../content/eras';
import { CardView } from './CardView';
import { useT } from '../i18n';

const KEEP = 2; // cards mounted on each side of the visible one

export function Feed({ cards }: { cards: CardData[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const t = useT();

  // Which card fills the screen? Native scroll-snap does the moving; we only observe.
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
  }, [cards]);

  // Safari's status bar (Dynamic Island area) and toolbar take the paper colour of the card on screen.
  useEffect(() => {
    const colour = eras[cards[active]?.era]?.paper ?? '#e9dcc0';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colour);
    document.documentElement.style.backgroundColor = colour;
    document.body.style.backgroundColor = colour;
  }, [active, cards]);

  // Laptop: arrow keys / Page keys / space move one card. (The browser's own scroll does the snapping.)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('[role="slider"], input, textarea')) return;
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

  return (
    <main className="feed" ref={ref}>
      {cards.map((card, i) => {
        const near = Math.abs(i - active) <= KEEP;
        return (
          <section
            key={card.id}
            className={`slot theme-${card.era}`}
            data-index={i}
            data-active={i === active || undefined}
            aria-roledescription="card"
            aria-label={t.cardOf(i + 1, cards.length)}
          >
            {near && <CardView card={card} index={i} total={cards.length} active={i === active} />}
          </section>
        );
      })}
    </main>
  );
}

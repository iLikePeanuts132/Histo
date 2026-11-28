import { useEffect, useRef, useState } from 'react';
import type { CardData } from '../content/types';
import { eras } from '../content/eras';
import { CardView } from './CardView';

const KEEP = 2; // cards mounted on each side of the visible one

export function Feed({ cards }: { cards: CardData[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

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
    const era = eras[cards[active]?.era];
    const colour = era?.paper ?? '#e9dcc0';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colour);
    document.documentElement.style.backgroundColor = colour;
    document.body.style.backgroundColor = colour;
  }, [active, cards]);

  return (
    <main className="feed" ref={ref}>
      {cards.map((card, i) => {
        const era = eras[card.era];
        const near = Math.abs(i - active) <= KEEP;
        return (
          <section
            key={card.id}
            className={`slot theme-${era.theme} era-${era.id}`}
            data-index={i}
            data-active={i === active || undefined}
            aria-roledescription="card"
            aria-label={`${i + 1} of ${cards.length}`}
          >
            {near && <CardView card={card} index={i} total={cards.length} active={i === active} />}
          </section>
        );
      })}
    </main>
  );
}

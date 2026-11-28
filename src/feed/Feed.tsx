import { useEffect, useRef, useState } from 'react';
import type { CardData } from '../content/types';
import { StoryCard } from '../cards/StoryCard';

export function Feed({ cards }: { cards: CardData[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Observe which card fills the screen. Native scroll-snap does the moving.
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

  return (
    <main className="feed" ref={ref}>
      {cards.map((card, i) => (
        <section
          key={card.id}
          className={`slot theme-${card.theme}`}
          data-index={i}
          data-active={i === active || undefined}
          aria-roledescription="card"
          aria-label={`${i + 1} of ${cards.length}`}
        >
          <StoryCard card={card} index={i} total={cards.length} />
        </section>
      ))}
    </main>
  );
}

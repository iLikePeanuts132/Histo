import { useRef, useState } from 'react';
import type { StoryCardData } from '../content/types';

interface Props { card: StoryCardData; index: number; total: number }

/**
 * Two axes, both native scroll-snap:
 *   vertical   (the feed)   = next card
 *   horizontal (this pager) = more about this card
 */
export function StoryCard({ card, index, total }: Props) {
  const pager = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const pages = 1 + card.more.length;

  const onScroll = () => {
    const el = pager.current;
    if (!el) return;
    const p = Math.round(el.scrollLeft / el.clientWidth);
    if (p !== page) setPage(p);
  };
  const goTo = (p: number) => {
    const el = pager.current;
    if (el) el.scrollTo({ left: p * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <article className="card story">
      <div className="texture" aria-hidden="true" />
      <header className="card-top">
        <span className="kicker">{card.kicker}</span>
        <span className="counter">
          {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </span>
      </header>

      <div className="pager" ref={pager} onScroll={onScroll}>
        <section className="page page-hook" data-shown={page === 0 || undefined}>
          <div className="art" aria-hidden="true" />
          <p className="date print" style={{ ['--d' as string]: 0 }}>{card.date}</p>
          <h1 className="headline print" style={{ ['--d' as string]: 1 }}>{card.headline}</h1>
          <div className="rule print" style={{ ['--d' as string]: 2 }} aria-hidden="true" />
          {card.lines.map((line, i) => (
            <p key={i} className="line print" style={{ ['--d' as string]: 3 + i }}>{line}</p>
          ))}
        </section>

        {card.more.map((m, i) => (
          <section key={i} className="page page-more" data-shown={page === i + 1 || undefined}>
            <p className="more-label">
              <span className="more-num">{String(i + 2).padStart(2, '0')}</span> {m.label}
            </p>
            {m.paras.map((p, j) => (
              <p key={j} className="more-para">{p}</p>
            ))}
            {m.facts && (
              <dl className="facts">
                {m.facts.map((f) => (
                  <div key={f.k} className="fact">
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}
      </div>

      <footer className="card-foot">
        <span className="source">Source — {card.source}</span>
        <div className="pager-nav">
          <div className="dots" aria-hidden="true">
            {Array.from({ length: pages }, (_, i) => (
              <span key={i} className="dot" data-on={i === page || undefined} />
            ))}
          </div>
          {page < pages - 1 ? (
            <button className="more-btn" onClick={() => goTo(page + 1)} aria-label="More about this event">
              More <span aria-hidden="true">→</span>
            </button>
          ) : (
            <button className="more-btn" onClick={() => goTo(0)} aria-label="Back to the start of this card">
              <span aria-hidden="true">←</span> Back
            </button>
          )}
        </div>
      </footer>
      {index === 0 && page === 0 && <p className="hint" aria-hidden="true">↑ next card · ← more</p>}
    </article>
  );
}

import { useRef, useState, type ReactNode } from 'react';
import type { CardData } from '../content/types';

interface Props {
  card: CardData;
  index: number;
  total: number;
  className?: string;
  children: ReactNode; // the card's main page
}

/**
 * Shared chrome for every card. Two axes, both native scroll-snap:
 *   vertical   (the feed)   = next card
 *   horizontal (this pager) = more about this card
 */
export function CardFrame({ card, index, total, className = '', children }: Props) {
  const pager = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const more = card.more ?? [];
  const pages = 1 + more.length;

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
    <article className={`card card-${card.type} ${className}`}>
      <div className="texture" aria-hidden="true" />
      <header className="card-top">
        <span className="kicker">{card.kicker}</span>
        <span className="counter">
          {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </span>
      </header>

      <div className="pager" ref={pager} onScroll={pages > 1 ? onScroll : undefined}>
        <section className="page page-main" data-shown={page === 0 || undefined}>
          {children}
        </section>

        {more.map((m, i) => (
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
        {pages > 1 && (
          <div className="pager-nav">
            <div className="dots" aria-hidden="true">
              {Array.from({ length: pages }, (_, i) => (
                <span key={i} className="dot" data-on={i === page || undefined} />
              ))}
            </div>
            {page < pages - 1 ? (
              <button className="more-btn" onClick={() => goTo(page + 1)} aria-label="More about this">
                More <span aria-hidden="true">→</span>
              </button>
            ) : (
              <button className="more-btn" onClick={() => goTo(0)} aria-label="Back to the start of this card">
                <span aria-hidden="true">←</span> Back
              </button>
            )}
          </div>
        )}
      </footer>
      {index === 0 && page === 0 && <p className="hint" aria-hidden="true">↑ next card · ← more</p>}
    </article>
  );
}

import type { StoryCardData } from '../content/types';

export function StoryCard({ card, index, total }: { card: StoryCardData; index: number; total: number }) {
  return (
    <article className="card story">
      <div className="texture" aria-hidden="true" />
      <header className="card-top">
        <span className="kicker">{card.kicker}</span>
        <span className="counter">
          {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </span>
      </header>

      <div className="card-body">
        <p className="date print" style={{ ['--d' as string]: 0 }}>{card.date}</p>
        <h1 className="headline print" style={{ ['--d' as string]: 1 }}>{card.headline}</h1>
        <div className="rule print" style={{ ['--d' as string]: 2 }} aria-hidden="true" />
        {card.lines.map((line, i) => (
          <p key={i} className="line print" style={{ ['--d' as string]: 3 + i }}>
            {line}
          </p>
        ))}
      </div>

      <footer className="card-foot">
        <span className="source">Source — {card.source}</span>
        {index === 0 && <span className="hint" aria-hidden="true">Swipe up</span>}
      </footer>
    </article>
  );
}

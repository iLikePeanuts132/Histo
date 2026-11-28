import type { StoryCardData } from '../content/types';

export function StoryCard({ card }: { card: StoryCardData }) {
  return (
    <>
      <div className="art" aria-hidden="true" />
      <p className="date print" style={{ ['--d' as string]: 0 }}>{card.date}</p>
      <h1 className="headline print" style={{ ['--d' as string]: 1 }}>{card.headline}</h1>
      <div className="rule print" style={{ ['--d' as string]: 2 }} aria-hidden="true" />
      {card.lines.map((line, i) => (
        <p key={i} className="line print" style={{ ['--d' as string]: 3 + i }}>{line}</p>
      ))}
    </>
  );
}

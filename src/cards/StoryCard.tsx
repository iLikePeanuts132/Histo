import type { StoryCardData } from '../content/types';
import { useT } from '../i18n';

/** Long headlines step down the era's type scale, so the story text still fits on one screen. */
export const headlineSize = (text: string) => {
  const n = text.length;
  return n > 80 ? 'hl-xl' : n > 60 ? 'hl-l' : n > 44 ? 'hl-m' : '';
};

export function StoryCard({ card }: { card: StoryCardData }) {
  const t = useT();
  return (
    <>
      <div className="art" aria-hidden="true" data-ticker={t.ticker.repeat(4)} />
      <p className="date print" style={{ ['--d' as string]: 0 }}>{card.date}</p>
      <h1 className={`headline print ${headlineSize(card.headline)}`} style={{ ['--d' as string]: 1 }}>
        <span className="hl">{card.headline}</span>
      </h1>
      <div className="rule print" style={{ ['--d' as string]: 2 }} aria-hidden="true" />
      {card.lines.map((line, i) => (
        <p key={i} className="line print" style={{ ['--d' as string]: 3 + i }}>{line}</p>
      ))}
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { ChainCardData } from '../content/types';
import { ease } from '../lib/motion';
import { Burst } from '../game/Burst';
import { useT } from '../i18n';
import { useCardGame } from '../game/cardGame';
import { XP } from '../game/store';

export function ChainCard({ card }: { card: ChainCardData }) {
  const [shown, setShown] = useState(1);
  const t = useT();
  const game = useCardGame(card);
  const all = shown >= card.links.length;
  const actions = useRef<HTMLDivElement>(null);
  // Keep the newest link and the button in view on short screens.
  useEffect(() => {
    if (shown > 1) actions.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [shown]);
  return (
    <>
      <h1 className="chain-headline print" style={{ ['--d' as string]: 0 }}>{card.headline}</h1>
      <ol className="chain" aria-live="polite">
        {card.links.slice(0, shown).map((l, i) => (
          <motion.li
            key={l.date}
            className="chain-link"
            initial={i === 0 ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: ease.print, delay: 0.12 }}
          >
            {i > 0 && (
              <motion.span
                className="chain-arrow"
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.2, ease: ease.out }}
              />
            )}
            <span className="chain-date">{l.date}</span>
            <span className="chain-text">{l.text}</span>
          </motion.li>
        ))}
      </ol>
      <div className="chain-actions" ref={actions}>
        {!all ? (
          <button className="big-btn" onClick={(e) => { const n = shown + 1; setShown(n); if (n >= card.links.length) game.reward('chain', XP.chain, e.currentTarget); }}>
            {t.thenWhat} <span className="btn-count">{shown}/{card.links.length}</span>
          </button>
        ) : (
          <div className="burst-anchor">
            {!card.sober && <Burst />}
            <button className="big-btn is-quiet" onClick={() => setShown(1)}>{t.replayChain}</button>
          </div>
        )}
      </div>
    </>
  );
}

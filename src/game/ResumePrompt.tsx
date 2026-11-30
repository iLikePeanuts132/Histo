import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CardData } from '../content/types';
import { useGame } from './store';
import { cardTitle } from './cardTitle';
import { useT } from '../i18n';
import { Arrow } from './icons';

/** On reopening the app: continue from the last card, or start over from the top. */
export function ResumePrompt({ deck }: { deck: CardData[] }) {
  const resumeFrom = useGame((s) => s.resumeFrom);
  const resolve = useGame((s) => s.resolveResume);
  const setLastCard = useGame((s) => s.setLastCard);
  const t = useT();
  const index = resumeFrom ? deck.findIndex((c) => c.id === resumeFrom) : -1;
  const card = index > 0 ? deck[index] : undefined;

  // Nothing to resume (first card, or the card no longer exists): don't ask.
  useEffect(() => {
    if (resumeFrom && !card) resolve(false);
  }, [resumeFrom, card, resolve]);

  return (
    <AnimatePresence>
      {card && (
        <motion.div className={`resume theme-${card.era}`} role="dialog" aria-modal="false" aria-labelledby="resume-title"
          initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30, delay: 0.4 }}>
          <p className="resume-kicker" id="resume-title">{t.welcomeBack}</p>
          <p className="resume-text">{t.youWereOn}</p>
          <p className="resume-title">{cardTitle(card)}</p>
          <div className="resume-actions">
            <button className="big-btn is-quiet" onClick={() => { resolve(false); setLastCard(deck[0].id); }}>{t.startOver}</button>
            <button className="big-btn" onClick={() => resolve(true)}>{t.continueReading} <Arrow dir="down" /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

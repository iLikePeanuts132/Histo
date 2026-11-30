import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { ReallyCardData } from '../content/types';
import { stamp, printIn } from '../lib/motion';
import { Burst } from '../game/Burst';
import { useT } from '../i18n';
import { useCardGame } from '../game/cardGame';
import { XP } from '../game/store';

export function ReallyCard({ card }: { card: ReallyCardData }) {
  const [open, setOpen] = useState(false);
  const t = useT();
  const game = useCardGame(card);
  const result = useRef<HTMLDivElement>(null);
  // On short screens the explanation can land below the fold: bring it up.
  useEffect(() => {
    if (open) setTimeout(() => result.current?.scrollIntoView({ block: 'end', behavior: 'smooth' }), 250);
  }, [open]);
  return (
    <div className="really" data-open={open || undefined}>
      <p className="really-label print" style={{ ['--d' as string]: 0 }}>{t.waitReally[0]}<br />{t.waitReally[1]}</p>
      <h1 className={`claim print ${card.claim.length > 70 ? 'is-long' : ''}`} style={{ ['--d' as string]: 1 }}>{card.claim}</h1>
      {card.date && <p className="date print" style={{ ['--d' as string]: 2 }}>{card.date}</p>}

      <div className="really-reveal" ref={result}>
        {open ? (
          <>
            <div className="burst-anchor">
              <motion.div className="verdict-stamp" {...stamp} role="status">{card.verdict}</motion.div>
              {!card.sober && <Burst />}
            </div>
            {card.explain.map((t, i) => (
              <motion.p key={i} className="line" {...printIn(i + 2)}>{t}</motion.p>
            ))}
          </>
        ) : (
          <button className="big-btn print" style={{ ['--d' as string]: 3 }} onClick={(e) => { setOpen(true); game.reward('reveal', XP.reveal, e.currentTarget); }}>
            {t.really}
          </button>
        )}
      </div>
    </div>
  );
}

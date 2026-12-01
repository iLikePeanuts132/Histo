import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { QuizCardData } from '../content/types';
import { stamp, shake, printIn } from '../lib/motion';
import { Burst } from '../game/Burst';
import { useT } from '../i18n';
import { useCardGame } from '../game/cardGame';
import { SecondChance } from '../game/SecondChance';

export function QuizCard({ card }: { card: QuizCardData }) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const right = picked === card.answer;
  const t = useT();
  const game = useCardGame(card);
  const result = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(!game.repeat);
  // On short screens the explanation can land below the fold: bring it up.
  useEffect(() => {
    if (done) setTimeout(() => result.current?.scrollIntoView({ block: 'end', behavior: 'smooth' }), 250);
  }, [done]);

  if (!ready) return <SecondChance points={[{ note: card.explain }]} onReady={() => setReady(true)} />;

  return (
    <>
      <h1 className={`question print ${card.question.length > 90 ? 'is-long' : ''}`} style={{ ['--d' as string]: 0 }}>{card.question}</h1>
      <div className="options" role="group" aria-label={t.answers}>
        {card.options.map((o, i) => {
          const state = !done ? '' : i === card.answer ? 'is-right' : i === picked ? 'is-wrong' : 'is-out';
          return (
            <div key={o} className="print" style={{ ['--d' as string]: 1 + i }}>
            <motion.button
              className={`option ${state}`}
              disabled={done}
              onClick={(e) => { setPicked(i); game.answer(i === card.answer, e.currentTarget); }}
              animate={done && i === picked && !right ? shake : undefined}
            >
              <span className="option-key">{String.fromCharCode(65 + i)}</span>
              <span className="option-text">{o}</span>
            </motion.button>
            </div>
          );
        })}
      </div>
      <div className="quiz-result" aria-live="polite" ref={result}>
        {done && (
          <>
            <div className="burst-anchor">
              <motion.div className={`verdict-stamp ${right ? '' : 'is-wrong'}`} {...stamp}>
                {right ? t.correct : t.notQuite}
              </motion.div>
              {right && !card.sober && <Burst />}
            </div>
            <motion.p className="line" {...printIn(1)}>{card.explain}</motion.p>
          </>
        )}
      </div>
    </>
  );
}

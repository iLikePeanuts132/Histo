import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion';
import type { SwipeCardData } from '../content/types';
import { stamp, printIn } from '../lib/motion';

type Phase = { kind: 'ask' } | { kind: 'feedback'; right: boolean; dir: 1 | -1 } | { kind: 'done' };

export function SwipeCard({ card }: { card: SwipeCardData }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<Phase>({ kind: 'ask' });
  const item = card.items[i];
  const tf = card.mode === 'truefalse';
  const [a, b] = tf ? ['False', 'True'] : item ? item.text.split(' | ') : ['', ''];

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-160, 160], [-10, 10]);
  const leftOp = useTransform(x, [-110, -20], [1, 0]);
  const rightOp = useTransform(x, [20, 110], [0, 1]);

  /** dir 1 = right (True / B first), -1 = left (False / A first) */
  const choose = (dir: 1 | -1) => {
    if (phase.kind !== 'ask') return;
    const saidYes = tf ? dir === 1 : dir === -1; // first-mode: left = A came first
    const right = saidYes === item.answer;
    if (right) setScore((s) => s + 1);
    setPhase({ kind: 'feedback', right, dir });
  };
  const next = () => {
    x.set(0);
    if (i + 1 >= card.items.length) setPhase({ kind: 'done' });
    else { setI(i + 1); setPhase({ kind: 'ask' }); }
  };
  const restart = () => { x.set(0); setI(0); setScore(0); setPhase({ kind: 'ask' }); };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const dx = info.offset.x, v = info.velocity.x;
    if (dx > 90 || v > 600) choose(1);
    else if (dx < -90 || v < -600) choose(-1);
  };

  if (phase.kind === 'done') {
    return (
      <div className="swipe-done">
        <p className="really-label">{card.headline}</p>
        <motion.p className="swipe-score" {...stamp}>{score}/{card.items.length}</motion.p>
        <p className="line">{score === card.items.length ? 'Clean sweep.' : score >= card.items.length - 1 ? 'Nearly flawless.' : 'History is sneaky like that.'}</p>
        <button className="big-btn is-quiet" onClick={restart}>Play again</button>
      </div>
    );
  }

  return (
    <>
      <div className="swipe-head print" style={{ ['--d' as string]: 0 }}>
        <h1 className="swipe-title">{card.headline}</h1>
        <span className="swipe-progress">{i + 1}/{card.items.length}</span>
      </div>

      <div className="swipe-stage">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={i}
            className="swipe-item"
            style={{ x, rotate, touchAction: 'pan-y' }}
            drag={phase.kind === 'ask' ? 'x' : false}
            dragSnapToOrigin
            dragElastic={0.9}
            onDragEnd={onDragEnd}
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={
              phase.kind === 'feedback'
                ? { x: phase.dir * 10, opacity: 1, scale: 1, y: 0 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={{ opacity: 0, x: (phase.kind === 'feedback' ? phase.dir : 1) * 400, transition: { duration: 0.25 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          >
            <motion.span className="swipe-tag is-left" style={{ opacity: leftOp }} aria-hidden="true">{a}</motion.span>
            <motion.span className="swipe-tag is-right" style={{ opacity: rightOp }} aria-hidden="true">{b}</motion.span>
            {tf ? (
              <p className="swipe-text">{item.text}</p>
            ) : (
              <p className="swipe-text">
                Which came first?<br /><b>← {a}</b><br />or<br /><b>{b} →</b>
              </p>
            )}
            {phase.kind === 'feedback' && (
              <motion.span className={`verdict-stamp in-item ${phase.right ? '' : 'is-wrong'}`} {...stamp}>
                {phase.right ? 'Right' : 'Wrong'}
              </motion.span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="swipe-foot" aria-live="polite">
        {phase.kind === 'ask' ? (
          <div className="swipe-buttons">
            <button className="big-btn is-split" onClick={() => choose(-1)}>← {a}</button>
            <button className="big-btn is-split" onClick={() => choose(1)}>{b} →</button>
          </div>
        ) : (
          <>
            <motion.p className="line swipe-note" {...printIn(0)}>{item.note}</motion.p>
            <button className="big-btn" onClick={next}>
              {i + 1 >= card.items.length ? 'See score' : 'Next'}
            </button>
          </>
        )}
      </div>
    </>
  );
}

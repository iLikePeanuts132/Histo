import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion';
import type { SwipeCardData, SwipeItem } from '../content/types';
import { stamp, printIn } from '../lib/motion';
import { Burst } from '../game/Burst';
import { useT } from '../i18n';
import { useCardGame } from '../game/cardGame';
import { XP, useGame } from '../game/store';
import { SecondChance } from '../game/SecondChance';
import { Arrow } from '../game/icons';

type Phase = { kind: 'ask' } | { kind: 'feedback'; right: boolean; dir: 1 | -1 } | { kind: 'done' };

interface ItemProps {
  item: SwipeItem;
  tf: boolean;
  a: string;
  b: string;
  phase: Phase;
  onChoose: (dir: 1 | -1) => void;
}

/**
 * One statement card. Each item owns its motion value, so the exit animation of the
 * previous card can never drag the next one with it.
 */
function Item({ item, tf, a, b, phase, onChoose }: ItemProps) {
  const t = useT();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-160, 160], [-10, 10]);
  const leftOp = useTransform(x, [-110, -30], [1, 0]);
  const rightOp = useTransform(x, [30, 110], [0, 1]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const dx = info.offset.x, v = info.velocity.x;
    // A real swipe: far enough, or a fast flick that also travelled a bit.
    if (dx > 100 || (dx > 45 && v > 700)) onChoose(1);
    else if (dx < -100 || (dx < -45 && v < -700)) onChoose(-1);
  };

  const exitDir = phase.kind === 'feedback' ? phase.dir : 1;

  return (
    <motion.div
      className="swipe-item"
      style={{ x, rotate, touchAction: 'pan-y' }}
      drag={phase.kind === 'ask' ? 'x' : false}
      dragSnapToOrigin
      dragElastic={0.85}
      dragMomentum={false}
      onDragEnd={onDragEnd}
      initial={{ opacity: 0, scale: 0.92, y: 16 }}
      animate={
        phase.kind === 'feedback'
          ? { x: phase.dir * 10, opacity: 1, scale: 1, y: 0 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      exit={{ opacity: 0, x: exitDir * 420, rotate: exitDir * 14, transition: { duration: 0.28, ease: 'easeIn' } }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
    >
      <motion.span className="swipe-tag is-left" style={{ opacity: leftOp }} aria-hidden="true">{a}</motion.span>
      <motion.span className="swipe-tag is-right" style={{ opacity: rightOp }} aria-hidden="true">{b}</motion.span>
      {tf ? (
        <p className="swipe-text">{item.text}</p>
      ) : (
        <p className="swipe-text">
          {t.whichFirst}<br /><b><Arrow dir="left" /> {a}</b>{t.or}<br /><b>{b} <Arrow /></b>
        </p>
      )}
      {phase.kind === 'feedback' && (
        <motion.span className={`verdict-stamp in-item ${phase.right ? '' : 'is-wrong'}`} {...stamp}>
          {phase.right ? t.right : t.wrong}
        </motion.span>
      )}
    </motion.div>
  );
}

export function SwipeCard({ card }: { card: SwipeCardData }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<Phase>({ kind: 'ask' });
  const t = useT();
  const game = useCardGame(card);
  const stage = useRef<HTMLDivElement>(null);
  const item = card.items[i];
  const tf = card.mode === 'truefalse';
  const [a, b] = tf ? [t.false, t.true] : item ? item.text.split(' | ') : ['', ''];
  const [ready, setReady] = useState(!game.repeat);
  // read once: the statements missed last time (all of them if we don't know)
  const [missed] = useState(() => useGame.getState().missed[card.id] ?? card.items.map((_, k) => k));

  /** dir 1 = right (True / B first), -1 = left (False / A first) */
  const choose = (dir: 1 | -1) => {
    if (phase.kind !== 'ask') return;
    const saidYes = tf ? dir === 1 : dir === -1; // first-mode: left = A came first
    const right = saidYes === item.answer;
    if (right) setScore((s) => s + 1);
    game.answer(right, stage.current, XP.swipeItem, `:i${i}`);
    setPhase({ kind: 'feedback', right, dir });
  };
  const next = () => {
    if (i + 1 >= card.items.length) setPhase({ kind: 'done' });
    else { setI(i + 1); setPhase({ kind: 'ask' }); }
  };
  const restart = () => { setI(0); setScore(0); setPhase({ kind: 'ask' }); };

  if (!ready) {
    const points = missed.slice(0, 3).map((k) => {
      const it = card.items[k];
      if (!tf) {
        const [x, y] = it.text.split(' | ');
        return { text: `${t.cameFirst} ${it.answer ? x : y}`, note: it.note };
      }
      return { text: it.text, verdict: it.answer ? t.true : t.false, note: it.note };
    });
    return <SecondChance points={points} onReady={() => setReady(true)} />;
  }

  if (phase.kind === 'done') {
    const perfect = score === card.items.length;
    return (
      <div className="swipe-done">
        <p className="really-label">{card.headline}</p>
        <div className="burst-anchor">
          <motion.p className="swipe-score" {...stamp}>{score}/{card.items.length}</motion.p>
          {!card.sober && score >= card.items.length - 1 && <Burst big={perfect} />}
        </div>
        <p className="line">{perfect ? t.sweep : score >= card.items.length - 1 ? t.nearly : t.sneaky}</p>
        <button className="big-btn is-quiet" onClick={restart}>{t.playAgain}</button>
      </div>
    );
  }

  return (
    <>
      <div className="swipe-head print" style={{ ['--d' as string]: 0 }}>
        <h1 className="swipe-title">{card.headline}</h1>
        <span className="swipe-progress">
          {card.items.map((_, k) => (
            <span key={k} className="swipe-pip" data-state={k < i ? 'done' : k === i ? 'now' : undefined} />
          ))}
        </span>
      </div>

      <div className="swipe-stage" ref={stage}>
        <AnimatePresence mode="popLayout">
          <Item key={i} item={item} tf={tf} a={a} b={b} phase={phase} onChoose={choose} />
        </AnimatePresence>
        {!card.sober && phase.kind === 'feedback' && phase.right && <Burst />}
      </div>

      <div className="swipe-foot" aria-live="polite">
        {phase.kind === 'ask' ? (
          <div className="swipe-buttons">
            <button className="big-btn is-split" onClick={() => choose(-1)}><Arrow dir="left" /> {a}</button>
            <button className="big-btn is-split" onClick={() => choose(1)}>{b} <Arrow /></button>
          </div>
        ) : (
          <>
            <motion.p className="line swipe-note" {...printIn(0)}>{item.note}</motion.p>
            <button className="big-btn" onClick={next}>
              {i + 1 >= card.items.length ? t.seeScore : t.next}
            </button>
          </>
        )}
      </div>
    </>
  );
}

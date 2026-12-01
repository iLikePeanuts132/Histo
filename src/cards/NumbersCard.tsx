import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCalm } from '../game/calm';
import type { NumbersCardData } from '../content/types';
import { locale, useLang } from '../i18n';

/** Motion pattern 3 — tick-up: count from 0, slowing down, then the final value slams in. */
function useTickUp(target: number, run: boolean, ms = 1500) {
  const reduce = useCalm();
  const [v, setV] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!run || done) return;
    if (reduce) { setV(target); setDone(true); return; }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - p, 4);
      setV(target * e);
      if (p < 1) raf = requestAnimationFrame(step);
      else setDone(true);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, done, target, ms, reduce]);
  return { v, done };
}

export function NumbersCard({ card, active }: { card: NumbersCardData; active: boolean }) {
  const { v, done } = useTickUp(card.value, active);
  const { lang } = useLang();
  const fmt = { minimumFractionDigits: card.decimals ?? 0, maximumFractionDigits: card.decimals ?? 0 };
  const finalText = `${card.prefix ?? ''}${card.value.toLocaleString(locale(lang), fmt)}`;
  const shown = v.toLocaleString(locale(lang), {
    minimumFractionDigits: card.decimals ?? 0,
    maximumFractionDigits: card.decimals ?? 0,
  });
  return (
    <>
      <p className="date print" style={{ ['--d' as string]: 0 }}>{card.date}</p>
      <div className="big-number" aria-label={`${card.prefix ?? ''}${card.value} ${card.unit}`}>
        <motion.span
          className="big-number-value"
          // long numbers (111,091) shrink to fit the screen width; short ones keep the full size
          style={{ fontSize: `min(clamp(110px, 20dvh, 172px), calc((100vw - 56px) / ${(0.5 * finalText.length).toFixed(2)}))` }}
          animate={done ? { scale: [1.08, 1] } : undefined}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {card.prefix}{shown}
        </motion.span>
        <span className="big-number-unit">{card.unit}</span>
      </div>
      <h1 className="num-headline print" style={{ ['--d' as string]: 2 }}>{card.headline}</h1>
      <div className="rule print" style={{ ['--d' as string]: 3 }} aria-hidden="true" />
      {card.lines.map((l, i) => (
        <p key={i} className="line print" style={{ ['--d' as string]: 4 + i }}>{l}</p>
      ))}
    </>
  );
}

import { motion } from 'framer-motion';
import { printIn } from '../lib/motion';
import { useT } from '../i18n';

export interface RecallPoint { text?: string; verdict?: string; note: string }

/** A card that comes back after a wrong answer: the explanation first, then the question again. */
export function SecondChance({ points, onReady }: { points: RecallPoint[]; onReady: () => void }) {
  const t = useT();
  return (
    <div className="recall">
      <p className="really-label print" style={{ ['--d' as string]: 0 }}>{t.recallLabel}</p>
      {points.map((p, i) => (
        <motion.div key={i} className="recall-point" {...printIn(i + 1)}>
          {p.text && <p className="recall-text">{p.text}{p.verdict && <b className="recall-verdict"> {p.verdict}</b>}</p>}
          <p className="line">{p.note}</p>
        </motion.div>
      ))}
      <motion.button className="big-btn recall-go" {...printIn(points.length + 1)} onClick={onReady}>{t.askAgain}</motion.button>
    </div>
  );
}

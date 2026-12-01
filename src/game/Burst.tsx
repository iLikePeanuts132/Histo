import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useCalm } from './calm';

/**
 * A one-shot spray of ink chips in the era's colours. Pure transform/opacity.
 * Place inside a positioned parent; it centres itself.
 */
export function Burst({ big = false }: { big?: boolean }) {
  const reduce = useCalm();
  const n = big ? 26 : 14;
  const bits = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
        const d = (big ? 120 : 80) + Math.random() * (big ? 90 : 60);
        return {
          x: Math.cos(a) * d,
          y: Math.sin(a) * d,
          r: (Math.random() - 0.5) * 300,
          s: 0.6 + Math.random() * 0.9,
          tone: i % 3 === 0 ? 'ink' : 'accent',
          shape: i % 4 === 0 ? 'bar' : 'chip',
        };
      }),
    [n, big],
  );
  if (reduce) return null;
  return (
    <span className="burst" aria-hidden="true">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className={`burst-bit is-${b.tone} is-${b.shape}`}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{ x: b.x, y: b.y, scale: b.s, rotate: b.r, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.1, 0.8, 0.3, 1], opacity: { duration: 0.75, ease: [0.7, 0, 1, 1] } }}
        />
      ))}
    </span>
  );
}

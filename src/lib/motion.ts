// The four motion patterns. Everything animated in the app uses these.
export const ease = {
  print: [0.2, 0.9, 0.25, 1.15] as const,  // slight overshoot, like ink settling
  out: [0.16, 1, 0.3, 1] as const,
};

/** 1. Print-in: content arrives from just below, staggered. */
export const printIn = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.52, ease: ease.print, delay: 0.08 + i * 0.09 },
});

/** 4. Stamp: slams onto the card with a tiny shake (our fake haptic). */
export const stamp = {
  initial: { opacity: 0, scale: 1.6, rotate: -8 },
  animate: { opacity: 1, scale: 1, rotate: -4 },
  transition: { type: 'spring', stiffness: 700, damping: 22, mass: 0.8 },
} as const;

/** Shake for wrong answers. */
export const shake = { x: [0, -8, 7, -5, 3, 0], transition: { duration: 0.36 } };

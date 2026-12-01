import { useReducedMotion } from 'framer-motion';
import { useGame } from './store';

/** True when the phone asks for reduced motion or the reader turned on Calm mode. */
export function useCalm(): boolean {
  const reduce = useReducedMotion();
  const calm = useGame((s) => s.calm);
  return !!reduce || calm;
}

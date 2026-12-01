import { useEffect, useRef } from 'react';
import { animate, motion, useAnimationControls, useMotionValue, useTransform } from 'framer-motion';
import { flameTier, useGame } from './store';
import { Flame, Gear } from './icons';
import { useLang, useT, locale } from '../i18n';

/** XP that ticks up to its new value and bumps, every time it grows. */
function XpCounter() {
  const xp = useGame((s) => s.xp);
  const { lang } = useLang();
  const mv = useMotionValue(xp);
  const shown = useTransform(mv, (v) => Math.round(v).toLocaleString(locale(lang)));
  const bump = useAnimationControls();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; mv.set(xp); return; }
    const c = animate(mv, xp, { duration: 0.6, ease: [0.16, 1, 0.3, 1] });
    void bump.start({ scale: [1, 1.35, 1], transition: { duration: 0.45, ease: [0.2, 0.9, 0.25, 1.2] } });
    return () => c.stop();
  }, [xp, mv, bump]);
  return (
    <motion.span className="hud-xp" animate={bump}>
      <motion.span>{shown}</motion.span> <span className="hud-unit">XP</span>
    </motion.span>
  );
}

export function Hud() {
  const streak = useGame((s) => s.streak);
  const combo = useGame((s) => s.combo);
  const open = useGame((s) => s.openSheet);
  const t = useT();
  return (
    <button className="hud" onClick={() => open('progress')} aria-label={t.openProgress}>
      <span className="hud-streak">
        <Flame tier={flameTier(streak)} lit={streak > 0} />
        <span>{streak}</span>
      </span>
      {combo >= 2 && (
        <motion.span key={combo} className="hud-combo" initial={{ scale: 1.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 600, damping: 18 }}>
          ×{combo}
        </motion.span>
      )}
      <XpCounter />
    </button>
  );
}

/** The gear next to the language box: opens the sheet straight on Settings. */
export function SettingsButton() {
  const open = useGame((s) => s.openSheet);
  const t = useT();
  return (
    <button className="gear-btn" onClick={() => open('settings')} aria-label={t.settings}>
      <Gear />
    </button>
  );
}

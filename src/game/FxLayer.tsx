import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { flameTier, useGame } from './store';
import { Burst } from './Burst';
import { Check, Flame } from './icons';
import { BadgeSeal } from './Badge';
import { sfx } from './sound';
import { useT } from '../i18n';

/**
 * Everything that floats above the feed: XP pops, combo stamps, the combo flash,
 * the streak toast and the era-badge reveal. Themed by the era on screen.
 */
export function FxLayer() {
  const era = useGame((s) => s.activeEra);
  const pops = useGame((s) => s.pops);
  const comboShow = useGame((s) => s.comboShow);
  const flash = useGame((s) => s.flash);
  const toast = useGame((s) => s.toast);
  const clearToast = useGame((s) => s.clearToast);
  const badge = useGame((s) => s.badgeReveal);
  const dismissBadge = useGame((s) => s.dismissBadge);
  const t = useT();

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(clearToast, 2600);
    return () => clearTimeout(id);
  }, [toast, clearToast]);

  useEffect(() => { if (comboShow) sfx.combo(comboShow.n); }, [comboShow]);
  useEffect(() => { if (badge) sfx.badge(); }, [badge]);
  useEffect(() => { if (toast?.kind === 'goal') sfx.badge(); }, [toast]);

  const n = comboShow?.n ?? 0;

  return (
    <div className={`fx theme-${badge ?? era}`} aria-live="polite">
      {/* +XP numbers float up from where they were earned */}
      {pops.map((p) => (
        <motion.span
          key={p.id}
          className={`xp-pop is-${p.kind}`}
          style={{ left: p.x, top: p.y }}
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 1, 0], y: -70, scale: [0.5, 1.25, 1, 1] }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], times: [0, 0.15, 0.7, 1] }}
        >
          {p.text}
        </motion.span>
      ))}

      {/* combo: escalates at 3 and 5 */}
      <AnimatePresence>
        {comboShow && (
          <motion.div
            key={comboShow.key}
            className={`combo-stamp tier-${n >= 5 ? 3 : n >= 3 ? 2 : 1}`}
            initial={{ opacity: 0, scale: 2.4, rotate: -14 }}
            animate={{ opacity: 1, scale: 1, rotate: -5 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
            transition={{ type: 'spring', stiffness: 520, damping: 17 }}
            onAnimationComplete={() => setTimeout(() => useGame.setState({ comboShow: null }), 650)}
          >
            <span className="combo-word">{t.combo}</span>
            <span className="combo-n">×{n}</span>
            {n >= 3 && <Burst big={n >= 5} />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ×5 combo: the whole screen flashes the era's accent */}
      <AnimatePresence>
        {flash > 0 && (
          <motion.div key={flash} className="fx-flash" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.32, 0] }}
            transition={{ duration: 0.5, times: [0, 0.2, 1] }} />
        )}
      </AnimatePresence>

      {/* streak toast */}
      <AnimatePresence>
        {toast?.kind === 'streak' && (
          <motion.div className="toast" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}>
            <motion.span className="toast-flame" initial={{ scale: 0.3 }} animate={{ scale: [0.3, 1.5, 1] }} transition={{ duration: 0.7, delay: 0.15 }}>
              <Flame tier={flameTier(toast.n)} />
            </motion.span>
            <span className="toast-text">
              <b>{t.streakDays(toast.n)}</b>
              <span>{toast.saved ? t.streakSaved : toast.earned ? t.freezeEarned : toast.n === 1 ? t.streakStart : t.streakKeep}</span>
            </span>
          </motion.div>
        )}
        {/* daily goal: stamped in with a burst */}
        {toast?.kind === 'goal' && (
          <motion.div key="goal" className="toast toast-goal" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}>
            <motion.span className="toast-check burst-anchor" initial={{ scale: 0.3, rotate: -20 }} animate={{ scale: [0.3, 1.4, 1], rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}>
              <Check />
              <Burst big />
            </motion.span>
            <span className="toast-text">
              <b>{t.goalToast(toast.n)}</b>
              <span>{t.goalToastText}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* era badge reveal */}
      <AnimatePresence>
        {badge && (
          <motion.div className="badge-reveal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={dismissBadge}>
            <motion.div className="badge-card" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }} onClick={(e) => e.stopPropagation()}>
              <p className="badge-kicker">{t.eraComplete}</p>
              <div className="badge-seal-wrap">
                <motion.div initial={{ scale: 2.6, rotate: -25, opacity: 0 }} animate={{ scale: 1, rotate: -6, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 15, delay: 0.25 }}>
                  <BadgeSeal era={badge} size={170} />
                </motion.div>
                <Burst big />
              </div>
              <h2 className="badge-title">{t.eraNames[badge]}</h2>
              <p className="line">{t.badgeEarned}</p>
              <button className="big-btn" onClick={dismissBadge}>{t.collect}</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

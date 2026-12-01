import { useEffect, useMemo, useState } from 'react';
import { animate, motion } from 'framer-motion';
import type { CardData } from '../content/types';
import { useGame } from '../game/store';
import { Burst } from '../game/Burst';
import { Hud, SettingsButton } from '../game/Hud';
import { cardTitle } from '../game/cardTitle';
import { useLang, useT, locale } from '../i18n';
import { Arrow } from '../game/icons';

function Count({ to, run, delay = 0 }: { to: number; run: boolean; delay?: number }) {
  const { lang } = useLang();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    const c = animate(0, to, { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [to, run, delay]);
  return <>{v.toLocaleString(locale(lang))}</>;
}

/** "Nice session": a natural stopping point after ~15 minutes. Not a wall: the feed carries on below. */
export function RecapCard({ active, cards, onNext }: { active: boolean; cards: Record<string, CardData>; onNext: () => void }) {
  const t = useT();
  const sessionXp = useGame((s) => s.sessionXp);
  const seen = useGame((s) => s.sessionSeen);
  const best = useGame((s) => s.sessionBestCombo);
  const streak = useGame((s) => s.streak);
  const remember = useMemo(() => {
    const pool = seen.map((id) => cards[id]).filter((c) => c && (c.type === 'story' || c.type === 'really' || c.type === 'numbers'));
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : undefined;
    // pick once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats: [string, number, string?][] = [
    [t.recapCards, seen.length],
    [t.recapXp, sessionXp, '+'],
    [t.recapCombo, best, '×'],
    [t.streak, streak],
  ];

  return (
    <article className="card card-recap">
      <div className="texture" aria-hidden="true" />
      <header className="card-top">
        <span className="kicker">{t.recapKicker}</span>
        <span className="top-right"><SettingsButton /><Hud /></span>
      </header>
      <div className="pager">
        <section className="page page-main recap-page">
          <motion.h1 className="recap-title" initial={{ opacity: 0, scale: 1.4, rotate: -4 }}
            animate={active ? { opacity: 1, scale: 1, rotate: -2 } : undefined}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}>
            {t.recapTitle}
          </motion.h1>
          <div className="recap-stats burst-anchor">
            {active && <Burst big />}
            {stats.map(([k, v, pre], i) => (
              <motion.div key={k} className="recap-stat" initial={{ opacity: 0, y: 16 }}
                animate={active ? { opacity: 1, y: 0 } : undefined} transition={{ delay: 0.2 + i * 0.1, duration: 0.45, ease: [0.2, 0.9, 0.25, 1.15] }}>
                <span className="recap-v">{pre}<Count to={v} run={active} delay={0.25 + i * 0.1} /></span>
                <span className="recap-k">{k}</span>
              </motion.div>
            ))}
          </div>
          {remember && (
            <motion.div className="recap-remember" initial={{ opacity: 0 }} animate={active ? { opacity: 1 } : undefined} transition={{ delay: 0.8 }}>
              <p className="more-label">{t.recapRemember}</p>
              <p className="recap-fact">{cardTitle(remember)}</p>
            </motion.div>
          )}
          <p className="line recap-note">{t.recapNote}</p>
          <button className="big-btn" onClick={onNext}>{t.keepGoing} <Arrow dir="down" /></button>
        </section>
      </div>
      <footer className="card-foot"><span className="source">Histo</span></footer>
    </article>
  );
}

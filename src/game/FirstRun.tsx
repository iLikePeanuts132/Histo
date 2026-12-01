import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from './store';
import { useCalm } from './calm';
import { useLang, useT, type Lang } from '../i18n';
import { AddHome, Arrow, Share, SwipeSide, SwipeUp } from './icons';
import { canInstallFromSafari, finishFirstRun, isFirstRun } from '../lib/firstRun';

const LANGS: { id: Lang; label: string }[] = [{ id: 'en', label: 'English' }, { id: 'pl', label: 'Polski' }];

/**
 * Shown once, to brand-new readers: how to swipe, which language, and (in iPhone Safari)
 * how to put Histo on the Home Screen so Safari doesn't clear the progress. Skippable.
 */
export function FirstRun() {
  const [open, setOpen] = useState(isFirstRun);
  const era = useGame((s) => s.activeEra);
  const { lang, setLang } = useLang();
  const t = useT();
  const calm = useCalm();
  const install = useRef(canInstallFromSafari()).current;
  const start = useRef<HTMLButtonElement>(null);

  useEffect(() => { if (open) start.current?.focus({ preventScroll: true }); }, [open]);

  const done = () => { finishFirstRun(); setOpen(false); };
  // one deliberate pattern: each block prints in after the one above it
  const step = (i: number) => (calm ? {} : {
    initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay: 0.12 + i * 0.09, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div className={`onboard theme-${era}`} role="dialog" aria-modal="true" aria-label={t.obDialog}
          initial={calm ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
          <div className="texture" aria-hidden="true" />
          <div className="onboard-inner">
            <header className="onboard-top">
              <span className="onboard-kicker">{t.obKicker}</span>
              <button className="onboard-skip" onClick={done}>{t.obSkip}</button>
            </header>

            <motion.h1 className="onboard-title" {...step(0)}>{t.obTitle}</motion.h1>

            <ol className="onboard-steps">
              <motion.li {...step(1)}>
                <SwipeUp />
                <p><b>{t.obUp}</b> {t.obUpText}</p>
              </motion.li>
              <motion.li {...step(2)}>
                <SwipeSide />
                <p><b>{t.obSide}</b> {t.obSideText}</p>
              </motion.li>
            </ol>

            <motion.div className="onboard-lang" role="group" aria-label={t.language} {...step(3)}>
              <span className="onboard-label">{t.language}</span>
              {LANGS.map((l) => (
                <button key={l.id} className="onboard-lang-btn" aria-pressed={lang === l.id} onClick={() => setLang(l.id)} lang={l.id}>
                  {l.label}
                </button>
              ))}
            </motion.div>

            {install && (
              <motion.section className="onboard-install" aria-labelledby="ob-install" {...step(4)}>
                <h2 id="ob-install" className="onboard-label">{t.obInstallTitle}</h2>
                <p className="onboard-why">{t.obInstallWhy}</p>
                <ol className="onboard-how">
                  <li><span className="onboard-n">1</span><span>{t.obShare} <Share /> <small>({t.obShareNote})</small></span></li>
                  <li><span className="onboard-n">2</span><span>{t.obAdd} <AddHome /></span></li>
                </ol>
              </motion.section>
            )}

            <motion.div className="onboard-go" {...step(5)}>
              <button ref={start} className="big-btn" onClick={done}>{t.obStart} <Arrow dir="up" /></button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

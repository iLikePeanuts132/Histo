import { motion } from 'framer-motion';
import type { EraId } from '../content/types';
import { eras } from '../content/eras';
import { eraIntros } from '../content/intros';
import { Hud, SettingsButton } from '../game/Hud';
import { useLang, useT } from '../i18n';

const ORDER = Object.keys(eras) as EraId[];

/** Chronological mode: a title card at the start of each era, in that era's own look. */
export function EraIntro({ era, active }: { era: EraId; active: boolean }) {
  const t = useT();
  const { lang } = useLang();
  const n = ORDER.indexOf(era) + 1;
  const [from, to] = eras[era].years.split('–');
  return (
    <article className="card card-intro">
      <div className="texture" aria-hidden="true" />
      <header className="card-top">
        <span className="kicker">{t.chapter} {String(n).padStart(2, '0')} / {ORDER.length}</span>
        <span className="top-right"><SettingsButton /><Hud /></span>
      </header>
      <div className="pager">
        <section className="page page-main intro-page">
          <div className="art" aria-hidden="true" data-ticker={t.ticker.repeat(4)} />
          {/* the years slam in, then the name prints under them */}
          <motion.p className="intro-years" initial={{ opacity: 0, scale: 1.35 }}
            animate={active ? { opacity: 1, scale: 1 } : undefined}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}>
            <span>{from}</span><span className="intro-dash">–</span><span>{to || t.now}</span>
          </motion.p>
          <h1 className="headline print" style={{ ['--d' as string]: 2 }}>{t.eraNames[era]}</h1>
          <div className="rule print" style={{ ['--d' as string]: 3 }} aria-hidden="true" />
          <p className="line print" style={{ ['--d' as string]: 4 }}>{eraIntros[era][lang]}</p>
        </section>
      </div>
      <footer className="card-foot"><span className="source">Histo</span></footer>
    </article>
  );
}

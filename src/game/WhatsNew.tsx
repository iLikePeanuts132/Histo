import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from './store';
import { useLang, useT } from '../i18n';
import { Close } from './icons';
import { takeWhatsNew } from '../lib/firstRun';
import type { Release } from '../content/changelog';

// Decided once per app start (and marked as seen right away, so it never shows twice).
let pending: Release | null | undefined;
const release = () => (pending === undefined ? (pending = takeWhatsNew()) : pending);

/** Once after an update: a small notice with the release notes. Never for brand-new readers. */
export function WhatsNew() {
  const [open, setOpen] = useState(false);
  const era = useGame((s) => s.activeEra);
  const { lang } = useLang();
  const t = useT();

  // after the first card has printed in, not on top of it
  useEffect(() => {
    if (!release()) return;
    const id = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(id);
  }, []);

  const r = release();
  return (
    <AnimatePresence>
      {open && r && (
        <motion.aside className={`whatsnew theme-${era}`} aria-labelledby="whatsnew-title"
          initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}>
          <div className="whatsnew-head">
            <p className="whatsnew-kicker" id="whatsnew-title">{t.whatsNew(r.version)}</p>
            <button className="whatsnew-close" onClick={() => setOpen(false)} aria-label={t.close}><Close /></button>
          </div>
          <ul className="whatsnew-list">
            {r.notes[lang].map((n) => <li key={n}>{n}</li>)}
          </ul>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

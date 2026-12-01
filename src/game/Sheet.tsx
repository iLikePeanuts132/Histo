import { useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import type { CardData } from '../content/types';
import { eras } from '../content/eras';
import { eraProgress, flameTier, todayKey, useGame } from './store';
import { BadgeSeal, eraOrder } from './Badge';
import { Arrow, Bookmark, Close, Flame, Freeze } from './icons';
import { storage } from '../lib/storage';
import { sfx } from './sound';
import { allCards } from '../content/deck';
import { useLang, useT, locale } from '../i18n';
import { cardTitle } from './cardTitle';


function Ring({ have, total }: { have: number; total: number }) {
  const r = 15, c = 2 * Math.PI * r;
  const p = total ? have / total : 0;
  return (
    <svg viewBox="0 0 36 36" className="ring" aria-hidden="true">
      <circle cx="18" cy="18" r={r} className="ring-track" />
      <circle cx="18" cy="18" r={r} className="ring-fill" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 18 18)" />
    </svg>
  );
}

function Progress() {
  const g = useGame();
  const t = useT();
  const { lang } = useLang();
  const nf = (n: number) => n.toLocaleString(locale(lang));
  const earned = eraOrder.filter((e) => g.badges[e]).length;
  const todayCount = g.day.d === todayKey() ? Object.keys(g.day.ids).length : 0;
  return (
    <div className="sheet-body">
      <div className="stat-row">
        <div className="stat"><span className="stat-v">{nf(g.xp)}</span><span className="stat-k">XP</span></div>
        <div className="stat">
          <span className="stat-v stat-flame"><Flame tier={flameTier(g.streak)} lit={g.streak > 0} />{g.streak}</span>
          <span className="stat-k">{t.streak}</span>
        </div>
        <div className="stat"><span className="stat-v">×{g.bestCombo}</span><span className="stat-k">{t.bestCombo}</span></div>
      </div>
      <p className="sheet-label">{t.today}</p>
      <div className="goal">
        <div className="goal-head">
          <b>{todayCount >= g.dailyGoal ? t.goalDone : t.cardsToday(Math.min(todayCount, g.dailyGoal), g.dailyGoal)}</b>
          <span>{todayCount}/{g.dailyGoal}</span>
        </div>
        <div className="goal-bar" aria-hidden="true">
          <motion.span className="goal-fill" initial={{ scaleX: 0 }} animate={{ scaleX: Math.min(1, todayCount / g.dailyGoal) }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }} />
        </div>
        <div className="goal-freeze">
          <Freeze on={g.freezes > 0} />
          <span><b>{t.freeze}</b><small>{t.freezeHint(g.freezes > 0)}</small></span>
        </div>
      </div>
      <p className="sheet-label">{t.eras} · {earned}/{eraOrder.length} {t.badges}</p>
      <ul className="era-list">
        {eraOrder.map((e, i) => {
          const pr = eraProgress(g.seen, e);
          const got = !!g.badges[e];
          return (
            <motion.li key={e} className={`era-row theme-${e}`} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
              <span className="era-badge"><BadgeSeal era={e} locked={!got} size={44} /></span>
              <span className="era-text">
                <b>{t.eraNames[e]}</b>
                <span>{eras[e].years}</span>
              </span>
              <span className="era-ring">
                <Ring have={pr.have} total={pr.total} />
                <span className="era-count">{pr.have}/{pr.total}</span>
              </span>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

function Collection({ cards }: { cards: CardData[] }) {
  const saved = useGame((s) => s.saved);
  const jump = useGame((s) => s.jump);
  const t = useT();
  const list = cards.filter((c) => saved[c.id]).sort((a, b) => saved[b.id] - saved[a.id]);
  if (!list.length) {
    return (
      <div className="sheet-body sheet-empty">
        <Bookmark on={false} />
        <p className="line">{t.collectionEmpty}</p>
      </div>
    );
  }
  return (
    <div className="sheet-body">
      <ul className="saved-list">
        {list.map((c, i) => (
          <motion.li key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
            <button className={`saved-item theme-${c.era}`} onClick={() => jump(c.id)}>
              <span className="saved-era">{t.eraNames[c.era]}</span>
              <span className="saved-title">{cardTitle(c)}</span>
            </button>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Hand the backup file to the share sheet (Save to Files, AirDrop), or download it where sharing files isn't possible. */
async function saveBackup(json: string): Promise<boolean> {
  const name = `histo-backup-${todayKey()}.json`;
  const file = new File([json], name, { type: 'application/json' });
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] });
      return true;
    }
  } catch (e) {
    if ((e as Error).name === 'AbortError') return false; // closed the share sheet
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return true;
}

function Group({ title }: { title: string }) {
  return <p className="sheet-label setting-group">{title}</p>;
}

function Settings() {
  const sound = useGame((s) => s.sound);
  const setSound = useGame((s) => s.setSound);
  const calm = useGame((s) => s.calm);
  const setCalm = useGame((s) => s.setCalm);
  const reset = useGame((s) => s.reset);
  const exportData = useGame((s) => s.exportData);
  const importData = useGame((s) => s.importData);
  const feedMode = useGame((s) => s.feedMode);
  const setFeedMode = useGame((s) => s.setFeedMode);
  const reshuffle = useGame((s) => s.reshuffle);
  const goal = useGame((s) => s.dailyGoal);
  const setGoal = useGame((s) => s.setDailyGoal);
  const open = useGame((s) => s.openSheet);
  const { lang } = useLang();
  const t = useT();
  const [confirm, setConfirm] = useState(false);
  const [pending, setPending] = useState<{ json: string; xp: number; at: string } | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const picker = useRef<HTMLInputElement>(null);
  const day = (iso: string) => new Date(iso).toLocaleDateString(locale(lang), { day: 'numeric', month: 'short', year: 'numeric' });

  const pick = async (f: File | undefined) => {
    if (!f) return;
    setNote(null);
    try {
      const json = await f.text();
      const parsed = JSON.parse(json);
      if (parsed?.app !== 'histo' || typeof parsed?.data?.xp !== 'number') throw new Error('not a backup');
      setPending({ json, xp: parsed.data.xp, at: typeof parsed.at === 'string' ? parsed.at : new Date().toISOString() });
    } catch {
      setNote(t.restoreBad);
    }
  };

  return (
    <div className="sheet-body">
      <Group title={t.groupFeed} />
      <div className="setting">
        <span><b>{t.dailyGoal}</b><small>{t.dailyGoalHint}</small></span>
        <span className="seg">
          {[5, 10, 20].map((n) => (
            <button key={n} aria-pressed={goal === n} data-on={goal === n || undefined} onClick={() => setGoal(n)}>{n}</button>
          ))}
        </span>
      </div>
      <div className="setting">
        <span><b>{t.feedOrder}</b><small>{t.feedOrderHint}</small></span>
        <span className="seg">
          <button aria-pressed={feedMode === 'shuffled'} data-on={feedMode === 'shuffled' || undefined}
            onClick={() => { if (feedMode !== 'shuffled') { setFeedMode('shuffled'); open(null); } }}>{t.shuffled}</button>
          <button aria-pressed={feedMode === 'chronological'} data-on={feedMode === 'chronological' || undefined}
            onClick={() => { if (feedMode !== 'chronological') { setFeedMode('chronological'); open(null); } }}>{t.chronological}</button>
        </span>
      </div>
      {feedMode === 'shuffled' && (
        <div className="setting">
          <span><b>{t.reshuffle}</b><small>{t.reshuffleHint}</small></span>
          <button className="big-btn is-quiet small" onClick={() => { reshuffle(allCards.map((c) => c.id)); open(null); }}>
            {t.reshuffle}
          </button>
        </div>
      )}

      <Group title={t.groupMotion} />
      <div className="setting">
        <span><b>{t.sound}</b><small>{t.soundHint}</small></span>
        <button className={`switch ${sound ? 'is-on' : ''}`} role="switch" aria-label={t.sound} aria-checked={sound}
          onClick={() => { setSound(!sound); if (!sound) setTimeout(sfx.good, 30); }}>
          <span className="switch-knob" />
        </button>
      </div>
      <div className="setting">
        <span><b>{t.calm}</b><small>{t.calmHint}</small></span>
        <button className={`switch ${calm ? 'is-on' : ''}`} role="switch" aria-label={t.calm} aria-checked={calm}
          onClick={() => setCalm(!calm)}>
          <span className="switch-knob" />
        </button>
      </div>

      <Group title={t.groupData} />
      <div className="setting">
        <span><b>{t.backupTitle}</b><small>{t.backupHint}</small></span>
        <button className="big-btn is-quiet small" onClick={async () => { if (await saveBackup(exportData())) setNote(t.backupDone); }}>
          {t.backup}
        </button>
      </div>
      <div className="setting">
        <span><b>{t.restoreTitle}</b><small>{t.restoreHint}</small></span>
        <button className="big-btn is-quiet small" onClick={() => picker.current?.click()}>{t.restore}</button>
        <input ref={picker} type="file" accept="application/json,.json" hidden
          onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = ''; }} />
      </div>
      {pending && (
        <div className="setting setting-ask" role="alertdialog" aria-label={t.restoreTitle}>
          <span><small>{t.restoreAsk(pending.xp.toLocaleString(locale(lang)), day(pending.at))}</small></span>
          <span className="ask-actions">
            <button className="big-btn is-quiet small" onClick={() => setPending(null)}>{t.restoreNo}</button>
            <button className="big-btn small is-danger"
              onClick={() => { const ok = importData(pending.json); setPending(null); setNote(ok ? t.restoreDone : t.restoreBad); }}>
              {t.restoreYes}
            </button>
          </span>
        </div>
      )}
      {note && <p className="setting-status" role="status">{note}</p>}
      <div className="setting">
        <span><b>{t.resetTitle}</b><small>{t.resetHint}</small></span>
        <button className={`big-btn is-quiet small ${confirm ? 'is-danger' : ''}`}
          onClick={() => { if (confirm) { reset(); setConfirm(false); } else setConfirm(true); }}>
          {confirm ? t.resetConfirm : t.reset}
        </button>
      </div>
      <div className="setting setting-note">
        <span><small>{t.dataNote}</small></span>
      </div>

      <Group title={t.groupAbout} />
      <div className="setting">
        <span><b>{t.accuracyTitle}</b><small>{t.accuracyText}</small></span>
      </div>
      <div className="setting">
        <span><b>{t.about}</b><small>{t.aboutHint}</small></span>
        <button className="big-btn is-quiet small" onClick={() => open('about')}>{t.aboutOpen}</button>
      </div>
      <div className="setting setting-note">
        <span><b>{t.versionTitle}</b><small className="mono">{t.versionText(`v${__APP_VERSION__}`, allCards.length, day(__BUILT_AT__))}</small></span>
      </div>
    </div>
  );
}

const ISSUES_URL = 'https://github.com/iLikePeanuts132/Histo/issues';
const GITHUB_PRIVACY_URL = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';

function Ext({ href, children }: { href: string; children: string }) {
  return (
    <a className="about-link" href={href} target="_blank" rel="noopener noreferrer">
      {children} <Arrow dir="right" />
    </a>
  );
}

/** Accuracy, privacy, credits and contact: what a visitor (or a rights holder) needs to know. */
function About() {
  const open = useGame((s) => s.openSheet);
  const t = useT();
  const [confirm, setConfirm] = useState(false);
  const erase = () => {
    storage.clear('histo.');
    window.location.reload();
  };
  return (
    <div className="sheet-body about">
      <button className="about-back" onClick={() => open('settings')}><Arrow dir="left" /> {t.settings}</button>
      <p className="about-lead">{t.aboutLead}</p>
      {t.aboutSections.map((sec) => (
        <section key={sec.id} className="about-sec">
          <h3>{sec.h}</h3>
          {sec.p.map((para, i) => <p key={i}>{para}</p>)}
          {sec.id === 'accuracy' && <Ext href={ISSUES_URL}>{t.reportIssue}</Ext>}
          {sec.id === 'privacy' && (
            <>
              <Ext href={GITHUB_PRIVACY_URL}>{t.githubPrivacy}</Ext>
              <div className="setting">
                <span><b>{t.eraseTitle}</b><small>{t.eraseHint}</small></span>
                <button className={`big-btn is-quiet small ${confirm ? 'is-danger' : ''}`}
                  onClick={() => (confirm ? erase() : setConfirm(true))}>
                  {confirm ? t.eraseConfirm : t.erase}
                </button>
              </div>
            </>
          )}
          {sec.id === 'contact' && <Ext href={ISSUES_URL}>{t.reportIssue}</Ext>}
          {sec.id === 'credits' && <Ext href={`${import.meta.env.BASE_URL}licenses.txt`}>{t.licenceTexts}</Ext>}
        </section>
      ))}
    </div>
  );
}

export function Sheet({ cards }: { cards: CardData[] }) {
  const sheet = useGame((s) => s.sheet);
  const open = useGame((s) => s.openSheet);
  const era = useGame((s) => s.activeEra);
  const t = useT();
  const drag = useDragControls(); // only the grip starts a drag, so the list inside can scroll
  const tabs = [['progress', t.progress], ['collection', t.collection], ['settings', t.settings]] as const;
  return (
    <AnimatePresence>
      {sheet && (
        <motion.div className={`sheet-wrap theme-${era}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => open(null)}>
          <motion.div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={t[sheet]}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            drag="y"
            dragControls={drag}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, i) => { if (i.offset.y > 120 || i.velocity.y > 700) open(null); }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-grip-zone" onPointerDown={(e) => drag.start(e)} style={{ touchAction: 'none' }}>
              <span className="sheet-grip" aria-hidden="true" />
            </div>
            <nav className="sheet-tabs" role="tablist">
              {tabs.map(([k, label]) => {
                const on = sheet === k || (k === 'settings' && sheet === 'about'); // About lives under Settings
                return (
                <button key={k} role="tab" aria-selected={on} data-on={on || undefined} onClick={() => open(k)}>
                  {label}
                  {on && <motion.span layoutId="tab-ink" className="tab-ink" />}
                </button>
                );
              })}
              <button className="sheet-close" onClick={() => open(null)} aria-label={t.close}><Close /></button>
            </nav>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={sheet} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }} className="sheet-scroll">
                {sheet === 'progress' && <Progress />}
                {sheet === 'collection' && <Collection cards={cards} />}
                {sheet === 'settings' && <Settings />}
                {sheet === 'about' && <About />}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { CardData, EraId } from '../content/types';
import { eras } from '../content/eras';
import { eraProgress, useGame } from './store';
import { BadgeSeal, eraOrder } from './Badge';
import { Check, Close, Search } from './icons';
import { useT } from '../i18n';
import { cardTitle } from './cardTitle';

const LIMIT = 50;

/** Lower case, accents off, ł → l: "Wałęsa", "walesa" and "WALĘSA" all match. Keeps the length of NFC text. */
export function fold(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').toLowerCase();
}

/** Everything a reader can read on a card, field by field (not ids, sources or coordinates). */
const SKIP = new Set(['id', 'type', 'era', 'mode', 'source', 'onDay', 'verdict', 'base']);
function texts(v: unknown, out: string[] = [], key = ''): string[] {
  if (SKIP.has(key)) return out;
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => texts(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) texts(x, out, k);
  return out;
}

interface Entry { c: CardData; title: string; titleF: string; fields: string[]; fieldsF: string[] }

function snippet(e: Entry, word: string): string | null {
  const i = e.fieldsF.findIndex((f) => f.includes(word));
  if (i < 0) return null;
  const at = e.fieldsF[i].indexOf(word), src = e.fields[i];
  const from = Math.max(0, at - 36), to = Math.min(src.length, at + word.length + 54);
  return `${from > 0 ? '…' : ''}${src.slice(from, to).trim()}${to < src.length ? '…' : ''}`;
}

const year = (c: CardData) => (c.onDay ? c.onDay.slice(0, 4) : c.y ? String(Math.floor(c.y)) : '');

/** Progress tab, lower half: every era with its cards, and a search over the reader's language. */
export function Browse({ cards }: { cards: CardData[] }) {
  const seen = useGame((s) => s.seen);
  const badges = useGame((s) => s.badges);
  const jump = useGame((s) => s.jump);
  const t = useT();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<EraId | null>(null);

  const index = useMemo<Entry[]>(() => cards.map((c) => {
    const title = cardTitle(c);
    const fields = texts(c);
    return { c, title, titleF: fold(title), fields, fieldsF: fields.map(fold) };
  }), [cards]);

  const words = fold(q).split(/\s+/).filter(Boolean);
  const results = useMemo(() => {
    if (!words.length) return null;
    const hits = index.filter((e) => words.every((w) => e.fieldsF.some((f) => f.includes(w))));
    // title matches first, then in reading (chronological) order
    return hits.sort((a, b) => Number(words.every((w) => b.titleF.includes(w))) - Number(words.every((w) => a.titleF.includes(w))));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, words.join(' ')]);

  const item = (e: Entry, i: number, snip: string | null) => (
    <motion.li key={e.c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 12) * 0.025 }}>
      <button className={`find-item theme-${e.c.era}`} onClick={() => jump(e.c.id)}>
        <span className="find-meta">
          <span className="find-year">{year(e.c)}</span>
          {seen[e.c.id] && <span className="find-seen" aria-label={t.seen}><Check /></span>}
        </span>
        <span className="find-title">{e.title}</span>
        {snip && <span className="find-snip">{snip}</span>}
      </button>
    </motion.li>
  );

  return (
    <>
      <div className="find">
        <Search />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search(cards.length)}
          aria-label={t.search(cards.length)} enterKeyHint="search" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} />
        {q && <button className="find-clear" onClick={() => setQ('')} aria-label={t.searchClear}><Close /></button>}
      </div>

      {results ? (
        <>
          <p className="sheet-label" role="status">{t.searchCount(results.length)}</p>
          <ul className="find-list">
            {results.slice(0, LIMIT).map((e, i) => item(e, i, words.every((w) => e.titleF.includes(w)) ? null : snippet(e, words[0])))}
          </ul>
          {results.length > LIMIT && <p className="find-more">{t.searchMore(LIMIT)}</p>}
        </>
      ) : (
        <>
          <p className="sheet-label">{t.eras} · {eraOrder.filter((e) => badges[e]).length}/{eraOrder.length} {t.badges}</p>
          <p className="find-hint">{t.browseHint}</p>
          <ul className="era-list">
            {eraOrder.map((e, i) => {
              const pr = eraProgress(seen, e);
              const isOpen = open === e;
              const list = isOpen ? index.filter((x) => x.c.era === e) : [];
              return (
                <motion.li key={e} className={`era-item theme-${e}`} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                  <button className="era-row" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : e)}>
                    <span className="era-badge"><BadgeSeal era={e} locked={!badges[e]} size={44} /></span>
                    <span className="era-text">
                      <b>{t.eraNames[e]}</b>
                      <span>{eras[e].years}</span>
                    </span>
                    <span className="era-ring">
                      <Ring have={pr.have} total={pr.total} />
                      <span className="era-count">{pr.have}/{pr.total}</span>
                    </span>
                  </button>
                  {isOpen && <ul className="find-list era-cards">{list.map((x, j) => item(x, j, null))}</ul>}
                </motion.li>
              );
            })}
          </ul>
        </>
      )}
    </>
  );
}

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

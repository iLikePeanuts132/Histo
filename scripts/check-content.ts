/* Content checks, run before every build (npm run check). Fails loudly on:
   duplicate ids, missing Polish text, Polish arrays that don't line up with the English,
   quiz answers out of range, sober cards without sources, etc. */
import { allCards, pl } from '../src/content/cards';

const errors: string[] = [];
const warn: string[] = [];
const ids = new Set<string>();

function cmp(id: string, path: string, en: unknown, o: unknown) {
  if (o === undefined) return;
  if (Array.isArray(en)) {
    if (!Array.isArray(o)) return errors.push(`${id}: ${path} should be an array in PL`);
    if (o.length !== en.length) errors.push(`${id}: ${path} has ${en.length} items in EN but ${o.length} in PL`);
    en.forEach((e, i) => cmp(id, `${path}[${i}]`, e, o[i]));
  } else if (en && typeof en === 'object') {
    if (!o || typeof o !== 'object' || Array.isArray(o)) {
      errors.push(`${id}: ${path} should be an object in PL`);
      return;
    }
    for (const k of Object.keys(o)) {
      if (!(k in (en as object))) errors.push(`${id}: PL has "${path}.${k}" which EN lacks`);
      else cmp(id, `${path}.${k}`, (en as Record<string, unknown>)[k], (o as Record<string, unknown>)[k]);
    }
  } else if (typeof en !== 'string' || typeof o !== 'string') {
    errors.push(`${id}: ${path} must be a text override in PL`);
  }
}

for (const c of allCards) {
  if (ids.has(c.id)) errors.push(`duplicate id ${c.id}`);
  ids.add(c.id);
  if (!c.source) errors.push(`${c.id}: no source`);
  const o = pl[c.id];
  if (!o) errors.push(`${c.id}: no Polish text`);
  else cmp(c.id, '', c, o);
  if (c.type === 'quiz' && (!Number.isInteger(c.answer) || c.answer < 0 || c.answer >= c.options.length)) errors.push(`${c.id}: answer out of range`);
  if (c.type === 'swipe' && c.mode === 'first' && c.items.some((it) => !it.text.includes(' | '))) errors.push(`${c.id}: "first" items need "A | B"`);
  if (c.type === 'timeline') {
    for (const e of c.events) if (e.t < c.start || e.t > c.end) errors.push(`${c.id}: event "${e.title}" outside range`);
  }
  if (!c.where && c.type !== 'timeline') warn.push(`${c.id}: no globe place`);
}

for (const id of Object.keys(pl)) {
  if (!ids.has(id)) errors.push(`Polish text has no matching card: ${id}`);
}

const byEra: Record<string, number> = {};
for (const c of allCards) byEra[c.era] = (byEra[c.era] ?? 0) + 1;
console.log(`${allCards.length} cards`, byEra);
if (warn.length) console.log(`${warn.length} warnings:\n  ` + warn.join('\n  '));
if (errors.length) {
  console.error(`\n${errors.length} errors:\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('content OK');

/* "On this day": only cards whose English date is one exact day ("1 October 1949").
   Ranges ("2 April – 14 June 1982"), months and years never count. */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
let dated = 0;
for (const c of allCards) {
  const date = 'date' in c ? c.date : undefined;
  const m = typeof date === 'string' ? /^(\d{1,2}) ([A-Z][a-z]+) (\d{4})$/.exec(date.trim()) : null;
  const month = m ? MONTHS.indexOf(m[2]) : -1;
  if (!m || month < 0) continue;
  const day = Number(m[1]);
  const check = new Date(Date.UTC(Number(m[3]), month, day));
  if (check.getUTCDate() !== day) { console.error(`${c.id}: impossible date ${date}`); process.exit(1); }
  c.onDay = `${m[3]}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  dated++;
}
console.log(`${dated} cards have an exact day (On this day)`);

/* One ready-to-use deck per language, so a reader only downloads their own language.
   Polish cards are fully merged here (numbers and coordinates come from the English). */
import { mkdirSync, writeFileSync } from 'node:fs';
import { localize } from '../src/content/localize';
mkdirSync('src/content/gen', { recursive: true });
writeFileSync('src/content/gen/en.json', JSON.stringify(allCards));
writeFileSync('src/content/gen/pl.json', JSON.stringify(localize(allCards, 'pl', pl)));
console.log('decks written: src/content/gen/{en,pl}.json');

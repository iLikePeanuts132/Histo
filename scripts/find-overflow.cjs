/* Finds every card whose text needs an inner scroll on a phone.
 *
 *   npm run build && npx vite preview --port 4173 &
 *   node scripts/find-overflow.cjs                 # both phone sizes, both languages
 *   node scripts/find-overflow.cjs --lang=pl --size=375x667
 *   node scripts/find-overflow.cjs --shots=wwi-panama,interwar-kanto --out=/tmp/shots
 *
 * Walks the feed in chronological order (calm mode, so nothing is mid-animation) and, for each card,
 * compares the main page's scrollHeight with its height. "More" pages are reported separately.
 * Uses the Playwright that is installed globally in the dev container.
 */
const { chromium } = require('playwright');
const fs = require('node:fs');

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const URL = args.url || 'http://localhost:4173/Histo/';
const sizes = (args.size ? [args.size] : ['390x844', '375x667']).map((s) => s.split('x').map(Number));
const langs = args.lang ? [args.lang] : ['en', 'pl'];
const shots = args.shots ? args.shots.split(',') : null;
const out = args.out || 'overflow-shots';
const extraStorage = args.storage ? JSON.parse(args.storage) : {};

async function run(lang, [w, h]) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await ctx.addInitScript(([lang, extra]) => {
    localStorage.setItem('histo.lang', lang);
    localStorage.setItem('histo.game.v1', JSON.stringify({ feedMode: 'chronological', calm: true }));
    // past the first-run screen and the "what's new" notice
    localStorage.setItem('histo.onboarded', '1');
    localStorage.setItem('histo.seenVersion', '999');
    for (const [k, v] of Object.entries(extra)) localStorage.setItem(k, v);
  }, [lang, extraStorage]);
  const page = await ctx.newPage();
  await page.goto(URL);
  await page.waitForSelector('.slot');
  await page.evaluate(() => document.fonts.ready);
  const total = await page.$$eval('.slot', (s) => s.length);
  const main = [], more = [];
  if (shots) fs.mkdirSync(out, { recursive: true });
  for (let i = 0; i < total; i++) {
    await page.evaluate((i) => { const f = document.querySelector('.feed'); f.scrollTo({ top: i * f.clientHeight }); }, i);
    await page.waitForFunction((i) => document.querySelector(`.slot[data-index="${i}"][data-active] .card, .slot[data-index="${i}"][data-active] > *`), i, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(120);
    const r = await page.evaluate((i) => {
      const slot = document.querySelector(`.slot[data-index="${i}"]`);
      const card = slot?.querySelector('.card');
      if (!card) return null;
      const id = card.getAttribute('data-card') || `intro:${[...slot.classList].find((c) => c.startsWith('theme-'))?.slice(6)}`;
      const over = (el) => el ? Math.max(0, el.scrollHeight - el.clientHeight) : 0;
      return {
        id, type: [...card.classList].find((c) => c.startsWith('card-'))?.slice(5),
        main: over(card.querySelector('.page-main')),
        more: [...card.querySelectorAll('.page-more')].map(over),
      };
    }, i);
    if (!r) continue;
    if (r.main > 1) main.push(`${r.id} (${r.type}, +${r.main}px)`);
    r.more.forEach((m, k) => { if (m > 1) more.push(`${r.id} more#${k + 1} (+${m}px)`); });
    if (shots && shots.includes(r.id)) await page.screenshot({ path: `${out}/${r.id}-${lang}-${w}x${h}.png` });
  }
  await browser.close();
  return { main, more };
}

(async () => {
  for (const size of sizes) for (const lang of langs) {
    const { main, more } = await run(lang, size);
    console.log(`\n${size.join('×')} ${lang.toUpperCase()}: ${main.length} cards need an inner scroll on the main page, ${more.length} "More" pages`);
    if (main.length) console.log('  ' + main.join('\n  '));
    if (more.length && args.verbose) console.log('  more: ' + more.join('\n  more: '));
  }
})();

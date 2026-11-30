/* Renders the app icons and iPhone splash screens from public/icons/icon.svg.
   Run: node scripts/make-icons.cjs  (uses the preinstalled Playwright Chromium) */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const svg = fs.readFileSync(path.join(root, 'public/icons/icon.svg'), 'utf8');
const font = (pkg, file) => 'file://' + path.join(root, 'node_modules/@fontsource', pkg, 'files', file);

// iPhone portrait sizes: [css width, css height, device pixel ratio]
const phones = [
  [440, 956, 3], [402, 874, 3], [430, 932, 3], [393, 852, 3], [428, 926, 3],
  [390, 844, 3], [375, 812, 3], [414, 896, 3], [414, 896, 2], [375, 667, 2],
];

(async () => {
  const b = await chromium.launch();
  const shot = async (html, w, h, dpr, out) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
    // load from a real file so the file:// font URLs are allowed
    const tmp = path.join(require('os').tmpdir(), 'histo-render.html');
    fs.writeFileSync(tmp, html);
    await p.goto('file://' + tmp, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(root, out), omitBackground: false });
    await p.close();
  };
  const iconPage = (pad) => `<html><body style="margin:0;background:#e9dcc0">
    <div style="width:100vw;height:100vh;display:grid;place-items:center">
      <div style="width:${100 - pad * 2}vw;height:${100 - pad * 2}vh">${svg.replace('<svg ', '<svg width="100%" height="100%" ')}</div>
    </div></body></html>`;

  for (const [size, name, pad] of [[180, 'apple-touch-icon.png', 0], [192, 'icon-192.png', 0], [512, 'icon-512.png', 0], [512, 'icon-maskable-512.png', 10], [32, 'favicon-32.png', 0]]) {
    await shot(iconPage(pad), size, size, 1, `public/icons/${name}`);
  }

  for (const [w, h, dpr] of phones) {
    const html = `<html><head><style>
      @font-face { font-family: BSD; font-weight: 900; src: url('${font('big-shoulders-display', 'big-shoulders-display-latin-900-normal.woff2')}'); }
      @font-face { font-family: Plex; font-weight: 500; src: url('${font('ibm-plex-mono', 'ibm-plex-mono-latin-500-normal.woff2')}'); }
      body { margin:0; background:#e9dcc0; color:#1d1812; }
      .wrap { height:100vh; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:22px;
        background: radial-gradient(circle, rgba(42,33,24,.16) .9px, transparent 1.3px) 0 0/5px 5px; }
      .mark { width:120px; height:120px; box-shadow: 6px 6px 0 #1d1812; }
      .word { font: 900 64px/1 BSD; letter-spacing:.02em; text-transform:uppercase; }
      .tag { font: 500 12px/1 Plex; letter-spacing:.18em; text-transform:uppercase; }
      .rule { width:160px; height:3px; background:#1d1812; box-shadow:0 6px 0 -1px #1d1812; }
    </style></head><body><div class="wrap">
      <div class="mark">${svg.replace('<svg ', '<svg width="100%" height="100%" ')}</div>
      <div class="word">Histo</div><div class="rule"></div><div class="tag">1914 → today</div>
    </div></body></html>`;
    await shot(html, w, h, dpr, `public/splash/splash-${w * dpr}x${h * dpr}.png`);
  }
  await b.close();
  console.log('icons and splash screens written');
})();

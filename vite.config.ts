import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { licenses } from './scripts/licenses-plugin.mjs';
import pkg from './package.json';

// GitHub Pages serves this repo at /Histo/ — must match the repo name exactly.
const base = '/Histo/';

/**
 * Starts downloading the reader's deck while the HTML is still being parsed, before React and the
 * app bundle arrive. The inline script picks the language the same way as initialLang() in
 * src/i18n/index.tsx and fetches only that file (through the service worker's cache once installed).
 * src/content/deck.ts picks the promise up from window.__histoDeck. Build only: dev fetches as before.
 */
function earlyDeck(): Plugin {
  return {
    name: 'histo-early-deck',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const urls: Record<string, string> = {};
        for (const f of Object.keys(ctx.bundle ?? {})) {
          const m = /^assets\/(en|pl)-[\w-]+\.json$/.exec(f);
          if (m) urls[m[1]] = base + f;
        }
        if (!urls.en || !urls.pl) throw new Error('early deck: deck files not found in the bundle');
        const js = `(function(){var u=${JSON.stringify(urls)},l=null;` +
          `try{l=localStorage.getItem('histo.lang')}catch(e){}` +
          `if(l!=='en'&&l!=='pl')l=(navigator.language||'').toLowerCase().indexOf('pl')===0?'pl':'en';` +
          `var p=fetch(u[l]).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()});` +
          `p.catch(function(){});window.__histoDeck={lang:l,url:u[l],p:p}})()`;
        return { html, tags: [{ tag: 'script', children: js, injectTo: 'head' }] };
      },
    },
  };
}

export default defineConfig({
  base,
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILT_AT__: JSON.stringify(new Date().toISOString()),
  },
  plugins: [
    react(),
    earlyDeck(),
    // licenses.txt: notices for every bundled package; the service worker is built separately, so its libraries are named here
    licenses(['workbox-core', 'workbox-precaching', 'workbox-routing', 'workbox-strategies', 'workbox-expiration']),
    VitePWA({
      registerType: 'autoUpdate', // new deploys replace the old version on the next open
      injectRegister: 'script-defer',
      includeAssets: ['icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/icon.svg'],
      manifest: {
        id: base,
        name: 'Histo: modern history, one swipe at a time',
        short_name: 'Histo',
        description: 'Modern history from 1914 to today as a swipeable feed. English and Polish.',
        lang: 'en',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#e9dcc0',
        theme_color: '#e9dcc0',
        categories: ['education', 'books'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Everything the app needs to run offline. Fonts: woff2 only (every supported browser uses it).
        // Splash screens are left out: iOS fetches the one it needs when you install.
        globPatterns: ['**/*.{js,css,html,woff2,svg}', 'icons/*.png'],
        globIgnores: ['splash/**'],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        navigateFallback: `${base}index.html`,
        cleanupOutdatedCaches: true,
        // Card decks (one per language) are not precached, so nobody downloads the other language.
        // The deck you read is cached the first time it loads and works offline from then on.
        runtimeCaching: [{
          urlPattern: /\/assets\/(en|pl)-[\w-]+\.json$/,
          handler: 'CacheFirst',
          options: { cacheName: 'histo-decks', expiration: { maxEntries: 6 } },
        }],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        // Separate, independently cached chunks that download in parallel.
        // Updating the cards doesn't make returning visitors re-download React or the animation library.
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
          if (id.includes('node_modules/framer-motion')) return 'motion';
          if (id.includes('/src/content/')) return 'content';
        },
      },
    },
  },
});

# Histo — project rules

Mobile-first PWA that teaches modern history (c. 1900–today) as a full-screen vertical swipe feed.
The owner works **from an iPhone only**: the only test surface is the deployed GitHub Pages URL in iPhone Safari.
The full build plan lives in `PLAN.md`.

## Working rules
- Work in stages (see `PLAN.md`). After each stage: commit, push, confirm the GitHub Actions deploy succeeded, give the live URL, then STOP and wait for "go".
- Design and check everything at 390×844 first (Playwright, iPhone emulation).
- Card content lives in `src/content/` data files, never hard-coded in components.
- Two languages: English and Polish. Every card needs Polish text in `src/content/cards/pl.ts` (same id, words only; numbers, dates-as-data, coordinates and answers come from the English card). Interface strings live in `src/i18n/index.tsx`. Write natural Polish, not literal translation; EN "trillion" = PL "bilion", EN "billion" = PL "miliard". Never translate a quote without keeping the original.

## iPhone / Safari requirements
- Installable PWA: manifest, apple-touch-icon, `apple-mobile-web-app-capable`, service worker for offline use after first load.
- `viewport-fit=cover`, respect `env(safe-area-inset-*)`, use `100dvh` not `100vh`.
- Feed = native CSS scroll-snap (`scroll-snap-type: y mandatory`), one card per screen. No JS scroll hijacking.
- No overscroll bounce / pull-to-refresh in the feed, no double-tap zoom, tap targets ≥44px.
- Animate only `transform` and `opacity`. Lazy-load heavy cards. Light on battery.
- iOS has no Vibration API: fake haptics with snappy micro-animations; optional short sounds, OFF by default, only after a user tap.
- Respect `prefers-reduced-motion`.
- localStorage access always wrapped in try/catch.

## Visual direction (must look DESIGNED, not AI-generated)
Each era has its own visual language, based on the real graphic design of that period:
- WWI / interwar: sepia, letterpress newspaper, halftone dots, telegram typography
- WWII: propaganda-poster style — bold flat shapes, 2–3 colour palettes
- Cold War / Soviet bloc: Constructivist diagonals, red/black/cream
- 60s–70s: Swiss/International style or pop-art colour blocks
- 80s–90s: early computer, VHS and print-magazine aesthetics
- 2000s–today: news-ticker, editorial, data-viz style

Use a strong editorial type pairing (a characterful serif or condensed display face for headlines + a clean text face) from Google Fonts, with a real type scale and strong hierarchy. Textures (paper grain, halftone, scanlines) in CSS/SVG. All illustrations, maps and icons hand-built in SVG/CSS/canvas — no stock photos, no copyrighted images, no photos of real people.

Motion: a few deliberate, well-eased patterns used consistently (cards that "print" in, maps that redraw, numbers that tick up, stamp/slam reveals). Motion should explain, not just decorate. Use Framer Motion or GSAP; no heavy UI kits.

## AVOID — the typical "AI-made website" look
- Purple/indigo/violet-to-blue or pink gradients, Tailwind default indigo/purple, blurry glowing gradient blobs
- Inter, Geist or plain system font for everything
- Generic dark mode with neon glow, glassmorphism everywhere
- Everything in rounded-2xl/3xl cards with soft drop shadows
- Default shadcn/ui look, Lucide icons everywhere, emoji as icons
- Pill badges above centered headlines; centered hero + three feature boxes
- Fade-up-on-scroll on every element
- Same size and spacing for everything
- Filler copy ("Unlock the power of history", "Embark on a journey", "Dive in")
- Fake stats, placeholder text left in

If something you're about to make looks like a default, change it.

## Accuracy (non-negotiable)
- Real dates, real numbers, no invented quotes. If unsure, leave it out.
- Each card has a short "source" line (e.g. the Wikipedia article title or a standard reference).
- After writing the content, do a separate review pass: re-check every date, number and claim, fix errors, and give a list of anything changed or still considered doubtful.
- Tragedies (Holocaust, Rwanda, 9/11 and similar) are marked `sober: true`: no witty tone, no like-burst, no golden variant, no XP pop on that card.

## Voice
Like a sharp, slightly witty history YouTuber talking to a friend. Concrete, specific, short sentences. No textbook tone, no hype words.

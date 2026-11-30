# Histo

**Modern history, one swipe at a time.** A mobile-first web app that teaches the history of roughly 1900 to today as a full-screen vertical feed, like Reels or TikTok, except every card is fact-checked and you come away knowing something.

**▶ Live: [ilikepeanuts132.github.io/Histo](https://ilikepeanuts132.github.io/Histo/)** · English & Polish

![Seven Histo cards from different eras, each in its own period design: a 1914 newspaper, a WWI front-line map, a WWII poster, a 1962 timeline, a 90s CRT screen, 2000s TV news and a 2008 financial paper](docs/feed.jpg)

---

## What it is

Swipe up for the next card. Swipe sideways for more about the one you're on. Each card is a short, specific piece of history written like a sharp friend explaining it: no textbook tone, no hype, and a source line on every card.

- **225 cards across 11 eras**, from the First World War to the 2020s, with Poland and Central Europe in the story rather than in a footnote.
- **8 card types**, mixed so the feed never repeats itself.
- **Every era looks like its own time**: WWI cards are set like a 1914 broadsheet, the 90s like a CRT screen, 2008 on salmon financial paper.
- **Interactive**: drag through timelines, watch front lines redraw on a map, swipe true-or-false games, and spin a globe to where it happened.
- **English and Polish**, switchable on every card.
- Built for **iPhone Safari first**, and laid out in two columns on tablets and laptops.

## Card types

| Type | What you do |
|---|---|
| **Story** | A headline that names the event, a short hook, then sideways pages: *What happened*, *Why it matters* |
| **Wait, really?** | A surprising claim. Tap, and the verdict is stamped on with the explanation |
| **Map** | A hand-drawn SVG map whose lines redraw through time, e.g. the Western Front 1914–1918 |
| **Timeline** | Drag a handle through years (or days, for the Cuban Missile Crisis); events print in as you pass them |
| **Numbers** | One big statistic that ticks up, with the context that makes it land |
| **Cause → effect** | Tap "Then what?" to add each link of a chain |
| **Quiz** | 2–4 options, instant feedback and the story behind the answer |
| **Swipe game** | *True or false?* or *Which came first?*: drag the card left or right |

Every card can also carry a **globe** that spins to the place where it happened.

## The game layer

Learning should feel good, so small rewards are everywhere, though never on cards about tragedies:

- **XP** for every card you view and everything you answer, with numbers that pop and a counter that ticks up.
- A **daily streak** whose flame grows at 3, 7 and 30 days.
- **Combos** for answers in a row: ×1.5 XP from 3, ×2 from 5, with stamps that get louder and a full-screen flash.
- **Era badges**: see every card of an era and its seal is stamped into your progress.
- Rare **golden cards** (about 1 in 12) in gold foil, worth ×3 XP.
- **Like** (or double-tap) and **save** cards to your Collection.
- **Spaced repetition**: get one wrong and it comes back 8–12 cards later as a *second chance*, then again the next day.
- After about 15 minutes, a **session report** card: a natural place to stop, though the feed carries on.
- Every button squeezes, springs back and leaves an ink ring. Sounds are optional and off by default.

Progress, settings and your place in the feed are saved on your device (localStorage). There are no accounts, cookies, ads or analytics, and nothing is sent anywhere.

## Era designs

Each era borrows the real graphic design of its period. No stock photos, no photos of real people: every illustration, map and texture is drawn in CSS or SVG.

| Era | Look |
|---|---|
| First World War | Letterpress broadsheet, halftone dots, dates as telegrams ending in STOP |
| Interwar & Depression | Tabloid newsprint, black masthead, ticker tape |
| Second World War | Three-colour propaganda poster, sunburst, off-register print |
| Early Cold War | Constructivist red and black diagonals |
| Decolonisation | Commemorative postage stamps with perforations and postmarks |
| 1960s–70s | Swiss grid, Ben-Day dots, pop colour |
| Late Cold War & 1989 | Samizdat: photocopy grain, typewritten text, red stencil bars |
| 1990s | CRT phosphor, scanlines, TV colour bars, VHS "▶ PLAY" |
| 9/11 & the 2000s | 24-hour news: lower-third headlines, scrolling ticker |
| 2008 crisis | Salmon financial paper and a falling price chart |
| 2010s–today | Editorial data graphics |

## Accuracy

History apps that invent things are worse than none, so:

- Only real dates and real numbers. **No invented quotes**; a quote is shown in its original language, with any translation beside it.
- Every card has a **source** line (usually the Wikipedia article title).
- After content is written there is a **separate fact-check pass** over every date, number and claim, in both languages.
- Tragedies such as the Holocaust, Rwanda and 9/11 are marked `sober`: no jokes, no rewards, no confetti.

Spotted an error? Please [open an issue](../../issues) with the card and a source.

## Tech

- **[Vite](https://vitejs.dev/) + [React](https://react.dev/) + TypeScript**
- **[Framer Motion](https://www.framer.com/motion/)** for the reveal, stamp and swipe animations
- **[d3-geo](https://github.com/d3/d3-geo)** and **[world-atlas](https://github.com/topojson/world-atlas)** (Natural Earth 1:110m) for the globe
- Fonts self-hosted through **[Fontsource](https://fontsource.org/)**: Big Shoulders Display, Source Serif 4, IBM Plex Mono, Old Standard TT, Special Elite, Archivo, VT323
- Deployed to **GitHub Pages** by GitHub Actions on every push to `main`

Some deliberate choices:

- **The feed is native CSS scroll-snap** (`scroll-snap-type: y mandatory`), with no JavaScript scroll hijacking, so it feels like iOS. The sideways pages are a second, horizontal scroll-snap.
- **Only `transform` and `opacity` are animated**, and only cards near the screen are mounted, to keep it smooth and light on battery.
- `100dvh`, `viewport-fit=cover`, safe-area insets, ≥44 px tap targets, no double-tap zoom, and Safari's toolbar tinted to match the card on screen.
- **`prefers-reduced-motion` is respected** everywhere.
- iOS has no Vibration API, so "haptics" are short, snappy micro-animations.

## Project structure

```
src/
  content/
    types.ts            card and era types
    eras.ts             the 11 eras (name, years, paper colour)
    cards/<era>.ts      English cards, one file per era
    cards/pl.ts         Polish text for every card, keyed by card id
    cards/index.ts      merges all eras into the feed
    localize.ts         merges a language overlay onto the cards
  cards/                one component per card type, plus the shared CardFrame
  feed/                 the scroll-snap feed
  maps/                 SVG maps and the globe
  game/                 reward effects
  i18n/                 interface strings (EN / PL) and the language switch
  styles/               tokens, feed layout, card styles, one theme per era
.github/workflows/      GitHub Pages deployment
```

## Adding a card

1. Add the card to the right era file in `src/content/cards/`, e.g. `wwii.ts`. Give it a unique `id`, a `source`, and optionally a `where` (`{ name, at: [lon, lat] }`) for the globe and `more` pages for extra context.
2. Add its Polish text to `src/content/cards/pl.ts` under the same `id`. Only the words go there: dates-as-data, coordinates, map lines and correct answers are shared with the English card, so the two languages can't drift apart.
3. Check every date and number against the source before committing.

## Running locally

Requires Node 18 or newer (CI uses Node 22).

```bash
npm install
npm run dev       # dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the production build
```

The app is served under `/Histo/` (see `base` in `vite.config.ts`), so open `http://localhost:5173/Histo/`.

## Roadmap

- [x] Swipe feed with native scroll-snap, deployed to GitHub Pages
- [x] All 8 card types, sideways context pages, globe
- [x] A visual theme for each of the 11 eras; tablet and laptop layout
- [x] English and Polish
- [x] Game layer: XP, daily streak, combos, era badges, rare golden cards, likes and a Collection, wrong answers coming back later, a session recap
- [x] Full content: 225 cards across 11 eras, every one in English and Polish, fact-checked as written
- [x] Installable PWA: Add to Home Screen, offline mode, icons, iPhone splash screens, split bundles
- [x] Shuffled or chronological feed, with resume where you left off

## Credits

- Map data: [Natural Earth](https://www.naturalearthdata.com/) (public domain), via [world-atlas](https://github.com/topojson/world-atlas).
- Fonts under the SIL Open Font License, except Special Elite (Apache License 2.0).
- Card facts are sourced on each card, mostly from Wikipedia.

No licence has been chosen for this project's own code and content yet.

---

<p align="center">
  <a href="https://claude.com/claude-code"><img alt="Built with Claude Code" src="https://img.shields.io/badge/Built%20with-Claude%20Code-D97757?style=for-the-badge&logo=claude&logoColor=white"></a>
  <a href="https://www.anthropic.com"><img alt="Anthropic" src="https://img.shields.io/badge/Anthropic-191919?style=for-the-badge&logo=anthropic&logoColor=white"></a>
</p>
<p align="center"><sub>Designed, written and coded with <a href="https://claude.com/claude-code">Claude Code</a> by Anthropic, built entirely from an iPhone.</sub></p>

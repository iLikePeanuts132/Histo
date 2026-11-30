# Histo — build plan

Live URL (from Stage 1): https://ilikepeanuts132.github.io/Histo/

## Stack
- Vite + React 18 + TypeScript. `base: '/Histo/'` (matches the repo name exactly; Pages paths are case-sensitive).
- Framer Motion for orchestrated reveals; plain CSS for scroll-snap, textures and loops.
- `vite-plugin-pwa` (Workbox) for manifest + service worker, `registerType: 'autoUpdate'`.
- Fonts self-hosted via `@fontsource/*` (the same Google Fonts files, but bundled so they work offline and avoid a request to Google).
- Zustand (≈1 KB) for game state, persisted to localStorage through a try/catch wrapper.
- Sounds synthesised with Web Audio (no audio files), off by default.
- Deploy: `.github/workflows/deploy.yml` → build → `actions/upload-pages-artifact` → `actions/deploy-pages`, on every push to `main`.

## File structure
```
.github/workflows/deploy.yml
index.html                     viewport-fit=cover, apple meta tags, theme-color
vite.config.ts                 base '/Histo/', PWA plugin, manifest
public/
  icons/                       icon-192/512, maskable, apple-touch-icon-180 (SVG-drawn, exported to PNG)
  splash/                      apple-touch-startup-image PNGs (iPhone sizes)
src/
  main.tsx
  App.tsx                      shell: top HUD, feed, sheets (Collection, Settings)
  styles/
    reset.css                  overscroll-behavior none, touch-action, safe areas
    tokens.css                 type scale, spacing scale, z-index
    textures.css               paper grain, halftone, scanlines, xerox noise (CSS/SVG)
    eras/*.css                 one file per era theme (CSS custom properties)
  content/
    types.ts                   Card union type, Era type
    eras.ts                    11 eras: id, years, theme id, badge
    cards/                     one file per era: wwi.ts, interwar.ts, … (≈5–7 cards each)
    index.ts                   merges + validates all cards
  feed/
    Feed.tsx                   scroll-snap container, IntersectionObserver for active card
    useFeedOrder.ts            ordering, golden roll, spaced-repetition re-insertion, recap insert
    CardFrame.tsx              shared chrome: era tag, source line, like/bookmark rail
  cards/                       one component per card type (lazy-loaded)
    StoryCard.tsx  ReallyCard.tsx  MapCard.tsx  TimelineCard.tsx
    NumbersCard.tsx  ChainCard.tsx  QuizCard.tsx  SwipeCard.tsx  RecapCard.tsx
  maps/                        hand-drawn simplified SVG paths + keyframes per map
  game/
    store.ts                   XP, streak, combo, era progress, likes, bookmarks, wrong-answer queue
    rewards.tsx                XP pop, combo meter, flame, badge reveal, like burst
    sound.ts                   Web Audio blips (opt-in)
  lib/
    storage.ts                 safe localStorage
    motion.ts                  the shared easing curves + 4 motion patterns
    reducedMotion.ts
```

## Motion vocabulary (used everywhere, nothing else)
1. **Print-in** — card content arrives like a press stroke: a 1-line mask wipes top→bottom, ink settles with slight overshoot (220 ms, custom ease).
2. **Redraw** — map borders and chart lines draw along their path (`pathLength`), territory fills step through years.
3. **Tick-up** — numbers count up with a slowing ease, last digit slams in with a 1.08→1 scale.
4. **Stamp** — verdicts, badges, "correct/wrong" hit the card at 1.4→1 scale with a 2-frame shake (the fake haptic).

Reduced motion: all four collapse to instant opacity changes.

## Type system
- Global pairing: **Big Shoulders Display** (condensed, poster-like headlines) + **Source Serif 4** (body, editorial) + **IBM Plex Mono** (dates, sources, numbers, ticker).
- Era accent faces (loaded only for that era): **Old Standard TT** (newsprint), **Special Elite** (telegram/typewriter), **Archivo** (Swiss grotesk, 60s), **VT323** (terminal, 90s).
- Scale (px at 390 wide): 72 / 48 / 32 / 22 / 17 / 13. Headlines tight (0.95 leading), body 1.4.

## Era visual styles
| # | Era | Look | Palette | Signature details |
|---|-----|------|---------|-------------------|
| 1 | WWI 1914–18 | Letterpress broadsheet | sepia paper #E9DCC0, ink #2A2118, rust #8C3B22 | Old Standard TT headlines, halftone dot vignettes, column rules, telegram strips in Special Elite |
| 2 | Interwar & Depression 1919–39 | Tabloid newsprint, ticker tape | newsprint #E4DED0, ink #1C1C1C, deep green #2F4A3A | ragged ink edges, stock-ticker strip, banner "EXTRA" headline blocks |
| 3 | WWII 1939–45 | Propaganda poster | oxblood #A3271F, navy #1F2A44, cream #EFE6D2 | 3 colours only, flat silhouettes, diagonal searchlights, heavy condensed caps, rough screenprint edges |
| 4 | Early Cold War 1945–62 | Constructivist | red #C8281E, black #111, cream #F1E9D6 | 15–30° diagonals, circles + bars, photomontage-style blocks (shapes only) |
| 5 | Decolonisation 1945–75 | Commemorative postage stamps | per-card flat 3-colour sets on #F4EEE2 | perforated stamp edges, denomination numbers, cancellation-mark stamps, woodcut lines |
| 6 | 1960s–70s | Swiss grid → pop colour blocks | white, #E2231A red, black; 70s: mustard #E3A72F, orange #D9541E, brown #5A3A22 | strict grid, flush-left Archivo, Ben-Day dots on the 70s cards |
| 7 | Late Cold War & 1989 | Samizdat + Constructivist | photocopy grey #DCDAD3, black, red #D0021B | xerox noise, stencilled type, typewriter samizdat pages, red diagonal bars |
| 8 | 1990s globalisation | Early computer / VHS / magazine | CRT black #0B0F0C, phosphor #7CFF9B, magazine yellow #F7D417 | VT323, scanlines, VHS timecode, bevelled windows, cut-out magazine collage |
| 9 | 9/11 & 2000s | 24-hour news | navy #0E1A2B, white, alert red #C4161C | lower-third bars, scrolling ticker, LIVE bug; sober cards muted to greys |
| 10 | 2008 crisis | Financial paper + market charts | salmon paper #F2DFD3, ink #1A1A1A, loss red #B3261E | price tables in Plex Mono, falling line charts redrawn, ▼ arrows |
| 11 | 2010s–today | Editorial data-viz | off-white #F6F5F1, ink #111, signal orange #FF5A1F, teal #0F7C7A | clean grids, annotated charts, notification-style chips (square, not pills) |

## Card types
1. **Story** — hook headline, 2–3 short lines, key date
2. **Wait, really?** — surprising fact, reveal on tap with a stamp
3. **Map** — SVG, borders/fronts/territory changing through keyframes (simplified, labelled "schematic")
4. **Timeline scrub** — drag a handle through years; events print in as you pass them
5. **Numbers** — one big stat that ticks up, with context line
6. **Cause → effect** — tap to reveal each link of the chain
7. **Quiz** — 2–4 options, instant feedback + explanation
8. **Swipe game** — "Which came first?" or "True or false?", swipe left/right through 3–5 items
Every card can carry extra **context pages** reached by swiping sideways (native horizontal scroll-snap); swiping up/down always moves the feed.
Every card can carry a `where` place: a **globe** (Natural Earth 1:110m, public domain, d3-geo) spins to it. Phones: last sideways page. Tablet/laptop (≥740×560): two columns, card left, globe + all context stacked right; arrow keys move the feed.
+ system cards: **Recap** (after ~15 min), **Badge unlock**

## Content files
`src/content/cards/<era>.ts`, merged in `src/content/cards/index.ts`. Themes: `.theme-<era id>` in `src/styles/eras.css`.

## The ~60 cards
(S Story · R Really · M Map · T Timeline · N Numbers · C Cause→effect · Q Quiz · W Swipe · ⚑ sober)

**1. WWI (1914–18)**
1. S — A wrong turn in Sarajevo (28 Jun 1914)
2. C — Five weeks from one shot to a world war (Jun–Aug 1914)
3. M — The Western Front: four years, a few miles (1914–18)
4. N — 57,470 British casualties on the first day of the Somme (1 Jul 1916)
5. W — True or false: WWI (incl. the 1914 Christmas truce)
6. S — Poland comes back after 123 years off the map (11 Nov 1918)

**2. Interwar & Great Depression (1919–39)**
7. M — Versailles redraws Europe: nine new borders (1918–22)
8. S — The Miracle on the Vistula (Battle of Warsaw, Aug 1920)
9. N — 4.2 trillion marks for one dollar (Nov 1923)
10. C — Black Tuesday to breadlines (Oct 1929 →)
11. R — Hitler never won a majority in a free election (appointed 30 Jan 1933)
12. Q — US unemployment at the Depression's 1933 low point?

**3. WWII (1939–45)**
13. S — 4:45 a.m., Westerplatte (1 Sep 1939)
14. R — The Nazi–Soviet pact came with a secret map (Aug 1939)
15. M — Europe 1939–45: the Axis tide in and out
16. T — Scrub the war: 1939 → 1945
17. S ⚑ — The Holocaust: six million Jews murdered; Auschwitz in occupied Poland
18. N — Warsaw Uprising: 63 days (1 Aug – 2 Oct 1944)
19. Q — Where was the first atomic bomb used in war?

**4. Early Cold War (1945–62)**
20. M — An iron curtain descends (1945–49)
21. N — Berlin Airlift: ~2.3 million tons flown in (1948–49)
22. S — 1956: Poznań in June, Budapest in October
23. C — Sputnik → NASA → Gagarin → the Moon (1957–69)
24. W — Which came first? (NATO vs Warsaw Pact, Korea, Stalin's death…)

**5. Decolonisation (1945–75)**
25. S — India at midnight, and Partition (15 Aug 1947)
26. M — Africa 1950 → 1980: the map changes colour
27. N — 17 African countries independent in one year (1960)
28. R — Suez 1956: the US forced Britain and France to back down
29. Q — Who led Ghana to independence in 1957?

**6. 1960s–70s**
30. S — The Berlin Wall goes up overnight (13 Aug 1961)
31. T — 13 days: the Cuban Missile Crisis, day by day (Oct 1962)
32. R — Apollo's guidance computer had about 4 KB of RAM (1969)
33. S — Prague Spring crushed — Polish troops among the invaders (Aug 1968)
34. C — 1973: oil embargo → prices quadruple → stagflation
35. W — True or false: the 60s & 70s

**7. Late Cold War & the fall of the USSR (1979–91)**
36. S — Gdańsk shipyard, August 1980: Solidarity is born
37. N — ~10 million Solidarity members within about a year
38. R — Martial law, 13 Dec 1981: the TV newsreaders wore uniforms
39. C — Poland's 1989 → the whole bloc falls (Round Table → 4 June → Wall → USSR)
40. M — 1989–91: one bloc, then 15 new states
41. Q — How many of 100 Senate seats did Solidarity win on 4 June 1989?

**8. 1990s globalisation**
42. S — CERN gives the web away (30 Apr 1993)
43. M — The West moves east: NATO 1999, EU 2004
44. N ⚑ — Rwanda: 100 days of genocide (Apr–Jul 1994)
45. R — The euro existed for three years without coins or notes (1999–2002)
46. W — Which came first? (Maastricht, Mandela elected, Dolly, Google…)

**9. 9/11 & the 2000s**
47. S ⚑ — 11 September 2001
48. T — 102 minutes: the morning of 9/11 (8:46–10:28)
49. C — 9/11 → Afghanistan (2001) → Iraq (2003)
50. R — The first iPhone had no App Store (2007 vs 2008)
51. Q — In what year did Poland join the EU?

**10. The 2008 crisis**
52. S — Lehman Brothers goes bust (15 Sep 2008)
53. C — Subprime loans → bundled bonds → Lehman → frozen credit → recession
54. N — $700 billion: the US bank bailout (TARP, Oct 2008)
55. R — Poland: the only EU economy that didn't shrink in 2009
56. W — True or false: the crash

**11. 2010s–today**
57. S — Tunisia, Dec 2010: the spark of the Arab Spring
58. Q — When did Russia annex Crimea?
59. N — 51.9%: the Brexit vote (23 Jun 2016)
60. T — COVID-19: from the first cluster to the end of the emergency (2019–23)
61. M — Ukraine 2022: the invasion and the front lines that moved (schematic)

Every one of these will be re-verified in Stage 5's fact-check pass; anything that can't be pinned down gets cut or reworded.

## Game layer (Stage 4)
- XP: +5 per card viewed (≥2 s on screen), +15 correct answer, +5 for trying; number-pop at the top HUD.
- Streak: days with ≥1 card; flame SVG grows in 4 sizes (1, 3, 7, 30 days).
- Combo: consecutive correct answers ×2/×3/×5, meter fills, effects escalate (ink splash → stamp → full-card colour flash).
- Era rings: progress per era in the HUD sheet; finishing an era unlocks its badge (stamp reveal), badge art matches the era style.
- Golden cards: ~1 in 12 chance, gold-foil treatment, ×3 XP. Never on sober cards.
- Like: tap the heart rail button for a burst in era colours. Bookmark → Collection sheet.
- Spaced repetition: a wrong quiz/swipe card returns 8–12 cards later, then again a day later.
- Recap card inserted after ~15 min of active time: cards seen, XP gained, one fact to remember. Feed continues below it.

## What I need from you

### A. Make the repository public (required)
The repo is currently **private**. GitHub Pages on a free account only works for public repos (a paid GitHub Pro plan is the alternative).
In iPhone Safari:
1. Open https://github.com/iLikePeanuts132/Histo and sign in.
2. Tap **aA** in the address bar → **Request Desktop Website** (the mobile layout hides Settings).
3. Tap **Settings** (gear tab at the top of the repo; scroll the tab bar sideways if needed).
4. Scroll to the very bottom → **Danger Zone** → **Change visibility** → **Change to public**, confirm through the dialogs.

### B. Turn on GitHub Pages with Actions
1. Still in **Settings** (desktop view), in the left sidebar under "Code and automation" tap **Pages**.
2. Under **Build and deployment** → **Source**, choose **GitHub Actions** (not "Deploy from a branch").
3. Nothing else to save — the workflow I add in Stage 1 does the rest.

### C. Let me deploy to `main`
Pages deploys from `main`, but I may only push to `claude/history-pwa-tiktok-feed-uphqai` unless you allow otherwise. Pick one:
- **Easiest:** reply "go, you can push to main" — I'll develop on the branch and merge into `main` at the end of each stage.
- Or I open a pull request each stage and you merge it from the GitHub app.

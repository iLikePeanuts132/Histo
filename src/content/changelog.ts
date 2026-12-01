import type { Lang } from '../i18n';

/** What changed in each version, newest first. The "what's new" notice shows the entry for __APP_VERSION__. */
export interface Release { version: string; date: string; notes: Record<Lang, string[]> }

export const changelog: Release[] = [
  {
    version: '0.2.0',
    date: '2026-12-01',
    notes: {
      en: [
        '30 new cards from China, Japan, India, Africa, Latin America and the Middle East.',
        'Long cards now fit on the screen without scrolling inside them.',
        'The era title cards were fact-checked and corrected.',
        'Browse every era’s cards and search them: open Progress.',
        'On this day: when a card’s date matches today, it opens the feed.',
        'Faster first start.',
      ],
      pl: [
        '30 nowych kart z Chin, Japonii, Indii, Afryki, Ameryki Łacińskiej i Bliskiego Wschodu.',
        'Długie karty mieszczą się teraz na ekranie bez przewijania w środku.',
        'Karty tytułowe epok przeszły weryfikację faktów i poprawki.',
        'Przeglądaj karty każdej epoki i przeszukuj je: otwórz Postępy.',
        'Tego dnia: gdy data karty wypada dziś, karta otwiera feed.',
        'Szybszy pierwszy start.',
      ],
    },
  },
];

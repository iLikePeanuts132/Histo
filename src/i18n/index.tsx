import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { storage } from '../lib/storage';
import type { EraId } from '../content/types';

export type Lang = 'en' | 'pl';

const ui = {
  en: {
    source: 'Source',
    more: 'More',
    back: 'Back',
    where: 'Where',
    moreAria: 'More about this',
    backAria: 'Back to the start of this card',
    hintPhone: '↑ next card · ← more',
    hintWide: 'Scroll or press ↓ for the next card',
    waitReally: ['Wait,', 'really?'],
    really: 'Really?',
    correct: 'Correct',
    notQuite: 'Not quite',
    answers: 'Answers',
    thenWhat: 'Then what?',
    replayChain: 'Replay the chain',
    right: 'Right',
    wrong: 'Wrong',
    next: 'Next',
    seeScore: 'See score',
    playAgain: 'Play again',
    sweep: 'Clean sweep.',
    nearly: 'Nearly flawless.',
    sneaky: 'History is sneaky like that.',
    true: 'True',
    false: 'False',
    whichFirst: 'Which came first?',
    or: 'or',
    schematic: 'Schematic',
    prevEvent: 'Previous event',
    nextEvent: 'Next event',
    year: 'Year',
    date: 'Date',
    globeAria: (p: string) => `Globe showing ${p}`,
    mapAria: 'Map',
    cardOf: (i: number, n: number) => `${i} of ${n}`,
    switchTo: 'Przełącz na polski',
    ticker: 'THE 2000s ◆ NEWS AROUND THE CLOCK ◆ ',
    // game
    openProgress: 'Open your progress',
    secondChance: 'Second chance',
    golden: 'Golden ×3',
    like: 'Like',
    save: 'Save to collection',
    unsave: 'Remove from collection',
    combo: 'Combo',
    streakDays: (n: number) => (n === 1 ? 'Day 1' : `${n}-day streak`),
    streakStart: 'Your streak starts today. Come back tomorrow.',
    streakKeep: 'You came back. The flame grows.',
    eraComplete: 'Era complete',
    badgeEarned: 'You have seen every card in this era. The badge is yours.',
    collect: 'Collect',
    locked: 'locked',
    streak: 'Streak',
    bestCombo: 'Best combo',
    eras: 'Eras',
    badges: 'badges',
    collectionEmpty: 'Nothing saved yet. Tap the bookmark on any card to keep it here.',
    sound: 'Sound',
    soundHint: 'Little clicks and chimes. Off by default.',
    language: 'Language',
    resetTitle: 'Reset progress',
    resetHint: 'XP, streak, badges, likes and saved cards.',
    reset: 'Reset',
    resetConfirm: 'Tap again to confirm',
    progress: 'Progress',
    collection: 'Collection',
    settings: 'Settings',
    close: 'Close',
    recapKicker: 'Session report',
    recapTitle: 'Nice session.',
    recapCards: 'cards seen',
    recapXp: 'XP earned',
    recapCombo: 'best combo',
    recapRemember: 'One thing to remember',
    recapNote: 'This is a good place to stop. Or keep going: the feed carries on below.',
    keepGoing: 'Keep going',
    eraNames: {
      wwi: 'First World War', interwar: 'Interwar & Depression', wwii: 'Second World War',
      earlycw: 'Early Cold War', decol: 'Decolonisation', sixties: 'The 60s & 70s',
      latecw: 'Late Cold War & 1989', nineties: '90s Globalisation', noughties: '9/11 & the 2000s',
      crash: 'The 2008 Crisis', today: '2010s to Today',
    } as Record<EraId, string>,
    map: { FRANCE: 'FRANCE', BELGIUM: 'BELGIUM', GERMANY: 'GERMANY', Channel: 'Channel',
           Paris: 'Paris', Amiens: 'Amiens', Ypres: 'Ypres', Reims: 'Reims', Verdun: 'Verdun', Brussels: 'Brussels', Metz: 'Metz' } as Record<string, string>,
  },
  pl: {
    source: 'Źródło',
    more: 'Więcej',
    back: 'Wróć',
    where: 'Gdzie',
    moreAria: 'Więcej o tym',
    backAria: 'Wróć na początek karty',
    hintPhone: '↑ następna karta · ← więcej',
    hintWide: 'Przewiń albo wciśnij ↓, żeby przejść dalej',
    waitReally: ['Zaraz,', 'serio?'],
    really: 'Serio?',
    correct: 'Dobrze',
    notQuite: 'Pudło',
    answers: 'Odpowiedzi',
    thenWhat: 'I co dalej?',
    replayChain: 'Od początku',
    right: 'Trafione',
    wrong: 'Pudło',
    next: 'Dalej',
    seeScore: 'Pokaż wynik',
    playAgain: 'Zagraj jeszcze raz',
    sweep: 'Bezbłędnie.',
    nearly: 'Prawie idealnie.',
    sneaky: 'Historia lubi zaskakiwać.',
    true: 'Prawda',
    false: 'Fałsz',
    whichFirst: 'Co było wcześniej?',
    or: 'czy',
    schematic: 'Schemat',
    prevEvent: 'Poprzednie wydarzenie',
    nextEvent: 'Następne wydarzenie',
    year: 'Rok',
    date: 'Data',
    globeAria: (p: string) => `Globus: ${p}`,
    mapAria: 'Mapa',
    cardOf: (i: number, n: number) => `${i} z ${n}`,
    switchTo: 'Switch to English',
    ticker: 'PIERWSZA DEKADA XXI WIEKU ◆ WIADOMOŚCI 24 GODZINY NA DOBĘ ◆ ',
    // gra
    openProgress: 'Pokaż postępy',
    secondChance: 'Druga szansa',
    golden: 'Złota ×3',
    like: 'Lubię to',
    save: 'Zapisz w kolekcji',
    unsave: 'Usuń z kolekcji',
    combo: 'Combo',
    streakDays: (n: number) => (n === 1 ? 'Dzień 1' : `${n} dni z rzędu`),
    streakStart: 'Seria zaczyna się dziś. Wpadnij jutro.',
    streakKeep: 'Znowu tu jesteś. Płomień rośnie.',
    eraComplete: 'Epoka zaliczona',
    badgeEarned: 'Wszystkie karty z tej epoki obejrzane. Odznaka jest twoja.',
    collect: 'Odbierz',
    locked: 'zablokowana',
    streak: 'Seria',
    bestCombo: 'Najlepsze combo',
    eras: 'Epoki',
    badges: 'odznak',
    collectionEmpty: 'Pusto. Stuknij zakładkę na dowolnej karcie, a trafi tutaj.',
    sound: 'Dźwięk',
    soundHint: 'Ciche kliknięcia i dźwięki nagród. Domyślnie wyłączone.',
    language: 'Język',
    resetTitle: 'Wyzeruj postępy',
    resetHint: 'XP, seria, odznaki, polubienia i zapisane karty.',
    reset: 'Wyzeruj',
    resetConfirm: 'Na pewno? Stuknij znowu',
    progress: 'Postępy',
    collection: 'Kolekcja',
    settings: 'Ustawienia',
    close: 'Zamknij',
    recapKicker: 'Podsumowanie sesji',
    recapTitle: 'Niezła sesja.',
    recapCards: 'obejrzane karty',
    recapXp: 'zdobyte XP',
    recapCombo: 'najlepsze combo',
    recapRemember: 'Zapamiętaj jedno',
    recapNote: 'Dobry moment na przerwę. Albo przewijaj dalej, kart nie brakuje.',
    keepGoing: 'Lecę dalej',
    eraNames: {
      wwi: 'I wojna światowa', interwar: 'Dwudziestolecie i Wielki Kryzys', wwii: 'II wojna światowa',
      earlycw: 'Wczesna zimna wojna', decol: 'Dekolonizacja', sixties: 'Lata 60. i 70.',
      latecw: 'Schyłek zimnej wojny i rok 1989', nineties: 'Globalizacja lat 90.', noughties: '11 września i pierwsza dekada XXI w.',
      crash: 'Kryzys 2008', today: 'Od 2010 do dziś',
    } as Record<EraId, string>,
    map: { FRANCE: 'FRANCJA', BELGIUM: 'BELGIA', GERMANY: 'NIEMCY', Channel: 'La Manche',
           Paris: 'Paryż', Amiens: 'Amiens', Ypres: 'Ypres', Reims: 'Reims', Verdun: 'Verdun', Brussels: 'Bruksela', Metz: 'Metz' } as Record<string, string>,
  },
} satisfies Record<Lang, unknown>;

export type UI = (typeof ui)['en'];

const KEY = 'histo.lang';

function initialLang(): Lang {
  const saved = storage.get(KEY);
  if (saved === 'en' || saved === 'pl') return saved;
  const nav = typeof navigator !== 'undefined' ? navigator.language || '' : '';
  return nav.toLowerCase().startsWith('pl') ? 'pl' : 'en';
}

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const setLang = (l: Lang) => {
    setLangState(l);
    storage.set(KEY, l);
  };
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
export const useT = (): UI => ui[useContext(Ctx).lang] as UI;
export const locale = (lang: Lang) => (lang === 'pl' ? 'pl-PL' : 'en-GB');

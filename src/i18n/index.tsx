import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { storage } from '../lib/storage';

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
    hintWide: 'Przewiń albo wciśnij ↓, by przejść dalej',
    waitReally: ['Serio,', 'naprawdę?'],
    really: 'Naprawdę?',
    correct: 'Dobrze',
    notQuite: 'Nie tym razem',
    answers: 'Odpowiedzi',
    thenWhat: 'I co dalej?',
    replayChain: 'Jeszcze raz',
    right: 'Dobrze',
    wrong: 'Źle',
    next: 'Dalej',
    seeScore: 'Wynik',
    playAgain: 'Zagraj jeszcze raz',
    sweep: 'Komplet. Brawo.',
    nearly: 'Prawie bez błędu.',
    sneaky: 'Historia lubi zaskakiwać.',
    true: 'Prawda',
    false: 'Fałsz',
    whichFirst: 'Co było pierwsze?',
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
    ticker: 'LATA 2000 ◆ WIADOMOŚCI NA OKRĄGŁO ◆ ',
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

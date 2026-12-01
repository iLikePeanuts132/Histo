import type { EraId } from './types';
import type { Lang } from '../i18n';

/** One line of context for each era's title card (chronological mode). */
export const eraIntros: Record<EraId, Record<Lang, string>> = {
  wwi: {
    en: 'An assassination in Sarajevo drags Europe’s empires into four years of industrial war. Four of them won’t survive it.',
    pl: 'Zamach w Sarajewie wciąga europejskie imperia w cztery lata wojny przemysłowej. Cztery z nich jej nie przetrwają.',
  },
  interwar: {
    en: 'Peace treaties redraw the map, German money melts, Wall Street crashes, and dictators start promising order.',
    pl: 'Traktaty kreślą nowe granice, niemiecki pieniądz traci wartość, Wall Street się wali, a dyktatorzy obiecują porządek.',
  },
  wwii: {
    en: 'Six years, fought across most of the world, with an estimated 70 to 85 million dead: the deadliest war in history.',
    pl: 'Sześć lat walk na większości globu i według szacunków od 70 do 85 milionów zabitych: najkrwawsza wojna w historii.',
  },
  earlycw: {
    en: 'The wartime allies split into two camps, both soon armed with nuclear weapons, and an Iron Curtain cuts Europe in half.',
    pl: 'Sojusznicy z czasów wojny dzielą się na dwa obozy, które wkrótce mają już bombę atomową, a żelazna kurtyna przecina Europę na pół.',
  },
  decol: {
    en: 'In three decades, dozens of colonies in Asia and Africa become independent states. Some by negotiation, some by war.',
    pl: 'W trzy dekady dziesiątki kolonii w Azji i Afryce stają się niepodległymi państwami. Jedne przy stole, inne przez wojnę.',
  },
  sixties: {
    en: 'The Moon landing, the Cuban missile crisis, street protests and colour TV: the world gets louder and faster.',
    pl: 'Lądowanie na Księżycu, kryzys kubański, protesty na ulicach i kolorowy telewizor: świat robi się głośniejszy i szybszy.',
  },
  latecw: {
    en: 'Afghanistan, Solidarity, Gorbachev. Then, in 1989, the Eastern Bloc comes apart in a matter of months.',
    pl: 'Afganistan, Solidarność, Gorbaczow. A potem, w 1989 roku, blok wschodni rozpada się w kilka miesięcy.',
  },
  nineties: {
    en: 'The Soviet Union is gone, the web arrives, and trade barriers come down across much of the world.',
    pl: 'Związku Radzieckiego już nie ma, przychodzi internet, a w większości świata padają bariery w handlu.',
  },
  noughties: {
    en: 'Four hijacked planes on 11 September 2001 open years of war, terror alerts and rolling news.',
    pl: 'Cztery porwane samoloty 11 września 2001 roku otwierają lata wojen, alarmów terrorystycznych i wiadomości nadawanych bez przerwy.',
  },
  crash: {
    en: 'An American housing bubble bursts, Lehman Brothers falls, and much of the world gets the bill.',
    pl: 'Pęka bańka na amerykańskim rynku nieruchomości, upada Lehman Brothers, a rachunek dostaje spora część świata.',
  },
  today: {
    en: 'Smartphones, social media, a pandemic, and Europe’s biggest war since 1945.',
    pl: 'Smartfony, media społecznościowe, pandemia i największa wojna w Europie od 1945 roku.',
  },
};

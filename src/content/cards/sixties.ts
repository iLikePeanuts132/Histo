import type { CardData } from '../types';

export const sixties: CardData[] = [
  {
    id: 'sixties-cuba-timeline',
    type: 'timeline',
    era: 'sixties',
    kicker: 'Drag through the crisis',
    headline: 'Thirteen days in October 1962',
    start: 13.5,
    end: 28.5,
    ticks: [
      { t: 14, label: '14' }, { t: 16, label: '16' }, { t: 18, label: '18' }, { t: 20, label: '20' },
      { t: 22, label: '22' }, { t: 24, label: '24' }, { t: 26, label: '26' }, { t: 28, label: '28 Oct' },
    ],
    where: { name: 'Cuba', at: [-79.5, 21.8] },
    source: 'Wikipedia: Cuban Missile Crisis; Vasily Arkhipov',
    events: [
      { date: '14 Oct', t: 14, title: 'A spy plane photographs Cuba', text: 'An American U-2 flies over the island and comes back with pictures of Soviet missile sites.' },
      { date: '16 Oct', t: 16, title: 'Kennedy sees the photos', text: 'From 150 km off Florida, the missiles could reach Washington within minutes. The thirteen days begin.' },
      { date: '22 Oct', t: 22, title: 'Kennedy goes on TV', text: 'He tells Americans about the missiles and announces a naval “quarantine” of Cuba.' },
      { date: '24 Oct', t: 24, title: 'The quarantine starts', text: 'Soviet ships heading for Cuba slow down or turn back.' },
      { date: '26 Oct', t: 26, title: 'Khrushchev offers a deal', text: 'He will take the missiles out if the US promises never to invade Cuba.' },
      { date: '27 Oct', t: 27, title: 'Black Saturday', text: 'A U-2 is shot down over Cuba and its pilot, Major Rudolf Anderson, is killed.' },
      { date: '27 Oct', t: 27.5, title: 'A torpedo nobody fired', text: 'Under attack from US depth charges, a Soviet submarine’s officers debate firing a nuclear torpedo. Vasily Arkhipov refuses.' },
      { date: '28 Oct', t: 28, title: 'The missiles go home', text: 'Khrushchev announces on radio that the missiles will be removed.' },
    ],
    more: [
      {
        label: 'The secret half of the deal',
        paras: [
          'In public, the US only promised not to invade Cuba. In private, Kennedy’s brother Robert agreed that American Jupiter missiles would leave Turkey.',
          'They were gone by April 1963. In the same year Washington and Moscow set up a direct hotline so the next crisis wouldn’t depend on letters and radio broadcasts.',
        ],
        facts: [
          { k: 'Crisis', v: '13 days' },
          { k: 'Jupiters out', v: 'Apr 1963' },
          { k: 'Hotline', v: '1963' },
        ],
      },
    ],
  },
  {
    id: 'sixties-apollo-memory',
    type: 'really',
    era: 'sixties',
    kicker: 'Apollo 11',
    claim: 'The computer that landed men on the Moon had about 4 KB of working memory.',
    verdict: 'True',
    date: '20 July 1969',
    where: { name: 'Cape Kennedy, Florida', at: [-80.6, 28.57] },
    explain: [
      'The Apollo Guidance Computer had 2,048 words of erasable memory, roughly 4 kilobytes. Its programs sat in about 72 KB of “core rope”, wires woven through magnetic rings by hand.',
      'During the landing it flashed 1202 alarms: it was overloaded. Its software dropped the less important jobs and kept flying.',
    ],
    source: 'Wikipedia: Apollo Guidance Computer; Core rope memory',
    more: [
      {
        label: 'For scale',
        paras: [
          'A phone with 6 GB of memory has over a million times more working memory than the computer that flew to the Moon.',
          'The computer was still a huge achievement: one of the first to use integrated circuits, and small enough to fit in a spacecraft.',
        ],
        facts: [
          { k: 'Erasable', v: '≈4 KB' },
          { k: 'Fixed', v: '≈72 KB' },
          { k: 'Weight', v: '≈32 kg' },
        ],
      },
    ],
  },
];

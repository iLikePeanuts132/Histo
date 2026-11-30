import type { CardData } from '../types';

export const noughties: CardData[] = [
  {
    id: 'noughties-iphone',
    type: 'really',
    era: 'noughties',
    kicker: 'San Francisco',
    claim: 'The first iPhone had no App Store.',
    verdict: 'True',
    date: 'June 2007',
    where: { name: 'San Francisco', at: [-122.42, 37.78] },
    explain: [
      'It launched in June 2007 with a fixed set of Apple apps. Developers were told to build web apps instead.',
      'The App Store opened in July 2008, a year later, with about 500 apps.',
    ],
    source: 'Wikipedia: iPhone (1st generation); App Store (Apple)',
    more: [
      {
        label: 'What else it lacked',
        paras: [
          'No 3G, no GPS chip, no copy and paste, no video recording. It ran on AT&T’s slower EDGE network.',
          'It sold anyway. Combining a phone, an iPod and a real web browser on one touchscreen was enough.',
        ],
        facts: [
          { k: 'Announced', v: 'Jan 2007' },
          { k: 'On sale', v: 'Jun 2007' },
          { k: 'App Store', v: 'Jul 2008' },
        ],
      },
    ],
  },
  {
    id: 'noughties-eu-quiz',
    type: 'quiz',
    era: 'noughties',
    kicker: 'Quick quiz · Europe',
    question: 'In what year did Poland join the European Union?',
    options: ['1999', '2004', '2007', '1995'],
    answer: 1,
    explain: '2004, on 1 May, together with nine other countries. It was the EU’s biggest ever enlargement. 1999 was the year Poland joined NATO.',
    where: { name: 'Warsaw', at: [21.01, 52.23] },
    source: 'Wikipedia: 2004 enlargement of the European Union',
    more: [
      {
        label: 'Who joined that day',
        paras: [
          'Cyprus, Czechia, Estonia, Hungary, Latvia, Lithuania, Malta, Poland, Slovakia and Slovenia.',
          'Seven of the ten had been in the Soviet bloc fifteen years earlier, and three of those had been part of the Soviet Union itself. Slovenia had been part of Yugoslavia.',
        ],
        facts: [
          { k: 'Date', v: '1 May 2004' },
          { k: 'New members', v: '10' },
          { k: 'Poland voted yes', v: '77%' },
        ],
      },
    ],
  },
];

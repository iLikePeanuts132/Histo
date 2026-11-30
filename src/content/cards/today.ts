import type { CardData } from '../types';

export const today: CardData[] = [
  {
    id: 'today-brexit',
    type: 'numbers',
    era: 'today',
    kicker: 'United Kingdom',
    value: 51.9,
    decimals: 1,
    unit: '% voted Leave',
    headline: 'The Brexit referendum',
    lines: [
      'On a turnout of 72.2%, the UK voted to leave the European Union.',
      'England and Wales voted Leave. Scotland and Northern Ireland voted Remain.',
    ],
    date: '23 June 2016',
    where: { name: 'London', at: [-0.13, 51.51] },
    source: 'Wikipedia: 2016 United Kingdom European Union membership referendum; Brexit',
    more: [
      {
        label: 'The numbers',
        paras: [
          'About 17.4 million people voted Leave and 16.1 million voted Remain: a gap of roughly 1.3 million.',
          'David Cameron, who had campaigned to stay, announced the next morning that he would stand down. He left office in July.',
        ],
        facts: [
          { k: 'Leave', v: '51.9%' },
          { k: 'Remain', v: '48.1%' },
          { k: 'UK left', v: '31 Jan 2020' },
        ],
      },
    ],
  },
  {
    id: 'today-crimea-quiz',
    type: 'quiz',
    era: 'today',
    kicker: 'Quick quiz · Ukraine',
    question: 'In what year did Russia annex Crimea?',
    options: ['2008', '2014', '2022', '1991'],
    answer: 1,
    explain: '2014. In February and March, Russian troops without insignia seized the peninsula, and a referendum held under occupation was used to justify annexation. Most of the world never recognised it.',
    where: { name: 'Crimea', at: [34.1, 44.95] },
    source: 'Wikipedia: Annexation of Crimea by the Russian Federation',
    more: [
      {
        label: 'What came next',
        paras: [
          'Within weeks, fighting broke out in Ukraine’s eastern Donbas region between Ukrainian forces and Russian-backed separatists.',
          'On 24 February 2022 Russia launched a full-scale invasion of Ukraine.',
        ],
        facts: [
          { k: 'Annexation', v: 'Mar 2014' },
          { k: 'Donbas war', v: 'from 2014' },
          { k: 'Full invasion', v: '24 Feb 2022' },
        ],
      },
    ],
  },
];

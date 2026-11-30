import type { CardData } from '../types';

export const earlycw: CardData[] = [
  {
    id: 'earlycw-airlift',
    type: 'numbers',
    era: 'earlycw',
    kicker: 'Berlin',
    value: 2.3,
    decimals: 1,
    unit: 'million US short tons',
    headline: 'Flown into West Berlin by the airlift',
    lines: [
      'In June 1948 the Soviets cut every road, railway and canal into West Berlin. The city had food for about five weeks.',
      'So the Americans and British flew everything in: flour, milk powder, medicine, and above all coal.',
    ],
    date: 'June 1948 – September 1949',
    where: { name: 'Tempelhof, Berlin', at: [13.4, 52.47] },
    source: 'Wikipedia: Berlin Blockade; Berlin airlift',
    more: [
      {
        label: 'How it worked',
        paras: [
          'Planes landed on a tight schedule, day and night. On one day in April 1949, nicknamed the Easter Parade, crews flew 1,398 flights.',
          'The Soviets lifted the blockade on 12 May 1949. Flights carried on into September to build up stocks.',
        ],
      },
      {
        label: 'Why it matters',
        paras: [
          'It was the first big crisis of the Cold War, and nobody fired a shot.',
          'Two German states emerged in 1949: West Germany in May and East Germany in October. They reunited in 1990.',
        ],
        facts: [
          { k: 'Blockade', v: '11 months' },
          { k: 'Best day', v: '1,398 flights' },
          { k: 'Lifted', v: '12 May 1949' },
        ],
      },
    ],
  },
  {
    id: 'earlycw-space-race',
    type: 'chain',
    era: 'earlycw',
    kicker: 'The space race',
    headline: 'One beeping ball to the Moon in 12 years',
    where: { name: 'Baikonur, Kazakhstan', at: [63.31, 45.92] },
    source: 'Wikipedia: Sputnik 1; NASA; Vostok 1; Apollo 11',
    links: [
      { date: '4 Oct 1957', text: 'The USSR launches Sputnik 1, the first artificial satellite. Americans can pick up its beep on their own radios.' },
      { date: '29 Jul 1958', text: 'Rattled, the United States creates NASA.' },
      { date: '12 Apr 1961', text: 'Yuri Gagarin becomes the first human in space. Another Soviet first.' },
      { date: '25 May 1961', text: 'Kennedy asks Congress to commit to landing a man on the Moon before the decade is out.' },
      { date: '20 Jul 1969', text: 'Apollo 11 lands. Armstrong and Aldrin step onto the Moon hours later, on 21 July by universal time.' },
    ],
    more: [
      {
        label: 'Why a beep was scary',
        paras: [
          'Sputnik went up on an R-7, the world’s first intercontinental ballistic missile. A rocket that can put a satellite in orbit can drop a warhead on another continent.',
          'A month later Sputnik 2 carried a dog, Laika, into orbit.',
        ],
        facts: [
          { k: 'Sputnik’s mass', v: '83.6 kg' },
          { k: 'One orbit', v: '96 min' },
          { k: 'Beeped for', v: '21 days' },
        ],
      },
    ],
  },
];

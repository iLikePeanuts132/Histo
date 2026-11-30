import type { CardData } from '../types';

export const latecw: CardData[] = [
  {
    id: 'latecw-gdansk',
    type: 'story',
    era: 'latecw',
    kicker: 'Lenin Shipyard · Gdańsk',
    headline: 'A shipyard strike gives birth to Solidarity',
    lines: [
      'Communist Poland fired crane operator Anna Walentynowicz, five months before her retirement.',
      'Her co-workers walked out. Two weeks later the regime signed away something unheard of in the Soviet bloc: a free trade union.',
    ],
    date: '14–31 August 1980',
    where: { name: 'Gdańsk Shipyard', at: [18.65, 54.36] },
    source: 'Wikipedia: Gdańsk Agreement; Solidarity (Polish trade union)',
    more: [
      {
        label: 'What happened',
        paras: [
          'The strike began on 14 August 1980. Lech Wałęsa, an electrician who had been fired from the shipyard in 1976, climbed over the fence to join it and became its leader.',
          'Strikes spread along the coast. A joint strike committee drew up 21 demands, and the first was trade unions independent of the Communist Party.',
          'On 31 August the government gave in and signed the Gdańsk Agreement.',
        ],
      },
      {
        label: 'Why it matters',
        paras: [
          'Solidarity grew to about 10 million members, roughly a third of Poland’s working-age population.',
          'The regime crushed it with martial law in December 1981. But in 1989 it had to sit down with Solidarity at the Round Table, and communism in Poland ended there.',
        ],
        facts: [
          { k: 'Demands', v: '21' },
          { k: 'Members', v: '≈10 million' },
          { k: 'Wałęsa’s Nobel', v: '1983' },
        ],
      },
    ],
  },
  {
    id: 'latecw-senate-quiz',
    type: 'quiz',
    era: 'latecw',
    kicker: 'Quick quiz · Poland 1989',
    question: 'Poland’s June 1989 election was only partly free. How many of the 100 Senate seats did Solidarity win?',
    options: ['51', '65', '99', '100'],
    answer: 2,
    explain: '99. The last seat went to an independent businessman. In the Sejm only 35% of seats were open to a free vote, and Solidarity won every one of them.',
    where: { name: 'Warsaw', at: [21.01, 52.23] },
    source: 'Wikipedia: 1989 Polish parliamentary election; Polish Round Table Agreement',
    more: [
      {
        label: 'How it came about',
        paras: [
          'Strikes in 1988 forced the government to talk. From February to April 1989, communists and Solidarity negotiated at the Round Table in Warsaw.',
          'The deal: legalise Solidarity, create a freely elected Senate, and open 35% of the Sejm to free contest.',
        ],
      },
      {
        label: 'What happened next',
        paras: [
          'The first round was on 4 June 1989, as Chinese troops suppressed the protests in Beijing. The second round followed on 18 June.',
          'In August, Tadeusz Mazowiecki became prime minister, the first non-communist head of government in the Soviet bloc in over forty years. That autumn, regimes across Central Europe fell one after another.',
        ],
        facts: [
          { k: 'Round Table', v: 'Feb–Apr 1989' },
          { k: 'Election', v: '4 & 18 June 1989' },
          { k: 'Mazowiecki PM', v: 'Aug 1989' },
        ],
      },
    ],
  },
];

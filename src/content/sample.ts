import type { CardData } from './types';

export const sampleCards: CardData[] = [
  {
    id: 'wwi-sarajevo',
    type: 'story',
    theme: 'wwi',
    kicker: 'Sarajevo · Bosnia',
    headline: 'Archduke Franz Ferdinand is shot in Sarajevo',
    lines: [
      'The heir to the Austro-Hungarian throne survived a bomb that morning.',
      'Then his driver took a wrong turn, stopped to reverse, and a 19-year-old called Gavrilo Princip was standing right there.',
    ],
    date: '28 June 1914',
    source: 'Wikipedia: Assassination of Archduke Franz Ferdinand',
    more: [
      {
        label: 'What happened',
        paras: [
          'Austria-Hungary had annexed Bosnia in 1908. Young Bosnian nationalists wanted it joined with Serbia instead, and six of them lined the Archduke’s route, armed with help from a Serbian secret society, the Black Hand.',
          'The first bomb bounced off his car and wounded people in the one behind. After a reception at the town hall, he decided to visit them in hospital. Nobody told his driver about the new route.',
          'The car turned into the wrong street and stopped. Princip fired twice, killing Franz Ferdinand and his wife Sophie.',
        ],
      },
      {
        label: 'Why it matters',
        paras: [
          'Austria-Hungary blamed Serbia and declared war on 28 July, exactly a month later.',
          'Alliances did the rest. Within a week Russia, Germany, France and Britain were at war too.',
        ],
        facts: [
          { k: 'Princip’s age', v: '19' },
          { k: 'Sentence', v: '20 years' },
          { k: 'Died in prison', v: '1918' },
        ],
      },
    ],
  },
  {
    id: 'wwii-westerplatte',
    type: 'story',
    theme: 'wwii',
    kicker: 'Westerplatte · Danzig',
    headline: 'Germany invades Poland. World War II begins',
    lines: [
      'At 4:45 a.m. the German battleship Schleswig-Holstein opened fire on Westerplatte, a Polish army depot on a strip of land in Danzig harbour.',
      'German troops crossed Poland’s borders the same morning.',
    ],
    date: '1 September 1939',
    source: 'Wikipedia: Battle of Westerplatte; Invasion of Poland',
    more: [
      {
        label: 'What happened',
        paras: [
          'After WWI, Danzig (Gdańsk) became a Free City under the League of Nations. Poland was allowed a small military depot there, at Westerplatte.',
          'The Schleswig-Holstein had sailed in a week earlier on an official “courtesy visit”. Then it opened fire at point-blank range.',
          'About 200 Polish soldiers under Major Henryk Sucharski were expected to last 12 hours. They held out for seven days.',
        ],
      },
      {
        label: 'Why it matters',
        paras: [
          'Britain and France declared war on Germany on 3 September.',
          'On 17 September the Soviet Union invaded Poland from the east, as secretly agreed with Hitler a month earlier. By early October, Poland was occupied and divided between them.',
        ],
        facts: [
          { k: 'Defenders', v: '≈200' },
          { k: 'Held out', v: '7 days' },
          { k: 'Soviet invasion', v: '17 Sep 1939' },
        ],
      },
    ],
  },
  {
    id: 'latecw-gdansk',
    type: 'story',
    theme: 'latecw',
    kicker: 'Lenin Shipyard · Gdańsk',
    headline: 'A shipyard strike gives birth to Solidarity',
    lines: [
      'Communist Poland fired crane operator Anna Walentynowicz, five months before her retirement.',
      'Her co-workers walked out. Two weeks later the regime signed away something unheard of in the Soviet bloc: a free trade union.',
    ],
    date: '14–31 August 1980',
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
];

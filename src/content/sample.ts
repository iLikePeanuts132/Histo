import type { CardData } from './types';

// Stage 1 test cards. Real facts, so nothing placeholder ships.
export const sampleCards: CardData[] = [
  {
    id: 'wwi-sarajevo',
    type: 'story',
    theme: 'wwi',
    kicker: 'Sarajevo · Bosnia',
    headline: 'A wrong turn started a world war',
    lines: [
      'That morning a bomb bounced off Archduke Franz Ferdinand’s car. He survived.',
      'Later his driver took a wrong turn and stopped to reverse.',
      'Gavrilo Princip happened to be standing right there.',
    ],
    date: '28 June 1914',
    source: 'Wikipedia: Assassination of Archduke Franz Ferdinand',
  },
  {
    id: 'wwii-westerplatte',
    type: 'story',
    theme: 'wwii',
    kicker: 'Gdańsk · Free City of Danzig',
    headline: '4:45 a.m. The first shots of the war',
    lines: [
      'The German battleship Schleswig-Holstein opened fire on Westerplatte, a Polish depot on a sandbar.',
      'About 200 Polish soldiers held out for seven days.',
    ],
    date: '1 September 1939',
    source: 'Wikipedia: Battle of Westerplatte',
  },
  {
    id: 'latecw-gdansk',
    type: 'story',
    theme: 'latecw',
    kicker: 'Lenin Shipyard · Gdańsk',
    headline: 'They fired a crane operator. The shipyard stopped.',
    lines: [
      'The sacking of Anna Walentynowicz set off a strike that spread along the coast.',
      'Two weeks later the regime signed the Gdańsk Agreement: the first independent trade union in the Soviet bloc.',
    ],
    date: '14–31 August 1980',
    source: 'Wikipedia: Gdańsk Agreement',
  },
];

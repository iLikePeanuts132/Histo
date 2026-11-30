import type { CardData } from '../types';

export const interwar: CardData[] = [
  {
    id: 'interwar-vistula',
    type: 'story',
    era: 'interwar',
    kicker: 'Warsaw · Poland',
    headline: 'Poland stops the Red Army at Warsaw',
    lines: [
      'Two years after Poland came back to the map, the Red Army was at the gates of its capital. Lenin hoped to carry revolution on west, into Germany.',
      'Józef Piłsudski hit the Soviet flank from the south. Within days the Red Army was in retreat.',
    ],
    date: '12–25 August 1920',
    where: { name: 'Warsaw', at: [21.01, 52.23] },
    source: 'Wikipedia: Battle of Warsaw (1920); Polish–Soviet War',
    more: [
      {
        label: 'What happened',
        paras: [
          'Poles call it the Miracle on the Vistula. On 16 August, Polish forces gathered south of the city struck north into the gap behind the Soviet armies.',
          'Polish codebreakers had cracked Red Army radio ciphers, so commanders could read Soviet orders.',
        ],
      },
      {
        label: 'Why it matters',
        paras: [
          'The Peace of Riga in March 1921 fixed Poland’s eastern border until 1939.',
          'It also stopped the Soviet push into Central Europe for a generation.',
        ],
        facts: [
          { k: 'Battle', v: 'Aug 1920' },
          { k: 'Peace of Riga', v: 'Mar 1921' },
          { k: 'Border held', v: 'to 1939' },
        ],
      },
    ],
  },
  {
    id: 'interwar-hyperinflation',
    type: 'numbers',
    era: 'interwar',
    kicker: 'Weimar Germany',
    value: 4.2,
    decimals: 1,
    unit: 'trillion marks',
    headline: 'The price of one US dollar in Germany',
    lines: [
      'In 1914 a dollar cost 4.2 marks. Same digits. Twelve more zeros.',
      'Prices rose so fast that people spent their wages the moment they got them.',
    ],
    date: 'November 1923',
    where: { name: 'Berlin', at: [13.4, 52.52] },
    source: 'Wikipedia: Hyperinflation in the Weimar Republic',
    more: [
      {
        label: 'How it happened',
        paras: [
          'Germany had paid for WWI largely by borrowing, then owed huge reparations after it.',
          'In January 1923, France and Belgium occupied the Ruhr, Germany’s industrial heartland, after missed payments. The government paid striking workers by printing money.',
        ],
      },
      {
        label: 'How it ended',
        paras: [
          'In November 1923 a new currency arrived, the Rentenmark. One Rentenmark was worth one trillion old marks.',
          'Prices steadied almost overnight. But people who had saved all their lives had lost everything, and many never trusted the Republic again.',
        ],
        facts: [
          { k: '1914', v: '4.2 marks/$' },
          { k: 'Nov 1923', v: '4.2 trillion' },
          { k: 'Rentenmark', v: '= 1 trillion' },
        ],
      },
    ],
  },
  {
    id: 'interwar-no-majority',
    type: 'really',
    era: 'interwar',
    kicker: 'Weimar Germany',
    claim: 'Hitler never won a majority in a free election.',
    verdict: 'True',
    date: '30 January 1933',
    where: { name: 'Berlin', at: [13.4, 52.52] },
    explain: [
      'The Nazis’ best result in a free election was 37.3%, in July 1932.',
      'He became chancellor because President Hindenburg appointed him. Conservative politicians were sure they could control him.',
      'Less than two months later, the Enabling Act let him make laws without parliament.',
    ],
    source: 'Wikipedia: July 1932 German federal election; Enabling Act of 1933',
    more: [
      {
        label: 'Seven weeks',
        paras: [
          'On 27 February 1933 the Reichstag building burned. The next day a decree suspended basic civil rights, and Communist leaders were rounded up.',
          'In the March election, held amid that intimidation, the Nazis still got only 43.9%.',
          'On 23 March the Enabling Act passed by 444 votes to 94. Only the Social Democrats voted against; the Communist deputies had already been arrested or had fled.',
        ],
        facts: [
          { k: 'July 1932', v: '37.3%' },
          { k: 'March 1933', v: '43.9%' },
          { k: 'One-party state', v: 'July 1933' },
        ],
      },
    ],
  },
];

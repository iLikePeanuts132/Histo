import type { CardData } from '../types';

export const crash: CardData[] = [
  {
    id: 'crash-lehman',
    type: 'story',
    era: 'crash',
    kicker: 'Wall Street · New York',
    headline: 'Lehman Brothers goes bust and the panic goes global',
    lines: [
      'A 158-year-old investment bank filed for bankruptcy with $639 billion in assets. Nothing that big had ever failed in America.',
      'Banks stopped trusting each other overnight, and lending froze around the world.',
    ],
    date: '15 September 2008',
    where: { name: 'New York', at: [-74.0, 40.71] },
    source: 'Wikipedia: Bankruptcy of Lehman Brothers; Financial crisis of 2007–2008',
    more: [
      {
        label: 'How it got there',
        paras: [
          'US house prices had boomed. Lenders handed mortgages to people who could barely pay them, then bundled the loans into bonds and sold them around the world.',
          'When house prices fell, those bonds turned toxic, and nobody knew who was holding how much. Lehman had borrowed heavily to buy in.',
          'No buyer could be found, and the US government refused to bail it out.',
        ],
      },
      {
        label: 'The week after',
        paras: [
          'The next day the government rescued the insurance giant AIG with an $85 billion loan.',
          'On 3 October Congress approved a $700 billion bank rescue fund. Recession followed across much of the world.',
        ],
        facts: [
          { k: 'Assets', v: '$639 bn' },
          { k: 'Founded', v: '1850' },
          { k: 'Bank rescue', v: '$700 bn' },
        ],
      },
    ],
  },
  {
    id: 'crash-green-island',
    type: 'really',
    era: 'crash',
    kicker: 'Poland · 2009',
    claim: 'Poland was the only EU economy that grew in 2009.',
    verdict: 'True',
    date: '2009',
    where: { name: 'Poland', at: [19.4, 52.1] },
    explain: [
      'Every other EU member’s economy shrank that year. Poland’s grew.',
      'On the EU’s GDP map it stood out as the only one in green, and the government proudly called Poland a “green island”.',
    ],
    source: 'Wikipedia: Economy of Poland; Great Recession in Europe',
    more: [
      {
        label: 'Why Poland',
        paras: [
          'Its economy relied more on people spending at home than on exports, so the collapse in world trade hit it less.',
          'The złoty fell sharply, which made Polish goods cheaper abroad, and EU funds kept roads and railways being built.',
          'Its banks had also lent less recklessly than many in the West.',
        ],
      },
    ],
  },
];

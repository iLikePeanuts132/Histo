import type { CardData } from '../types';

export const decol: CardData[] = [
  {
    id: 'decol-ghana-quiz',
    type: 'quiz',
    era: 'decol',
    kicker: 'Quick quiz · Gold Coast',
    question: 'In 1957 the Gold Coast became independent Ghana. Who led it there?',
    options: ['Jomo Kenyatta', 'Kwame Nkrumah', 'Patrice Lumumba', 'Julius Nyerere'],
    answer: 1,
    explain: 'Kwame Nkrumah. Ghana became independent on 6 March 1957, one of the first colonies south of the Sahara to break free. Kenyatta later led Kenya, Lumumba the Congo and Nyerere Tanganyika.',
    where: { name: 'Accra, Ghana', at: [-0.19, 5.6] },
    source: 'Wikipedia: Kwame Nkrumah; Ghana',
    more: [
      {
        label: 'How he did it',
        paras: [
          'Nkrumah’s Convention People’s Party organised strikes and boycotts under the slogan “Self-Government Now”. The British jailed him in 1950.',
          'His party won the 1951 election while he was still in prison. The British released him and made him leader of government business.',
        ],
        facts: [
          { k: 'Independence', v: '6 Mar 1957' },
          { k: 'Old name', v: 'Gold Coast' },
          { k: 'Ruled by', v: 'Britain' },
        ],
      },
    ],
  },
  {
    id: 'decol-year-of-africa',
    type: 'numbers',
    era: 'decol',
    kicker: 'The Year of Africa',
    value: 17,
    unit: 'new countries',
    headline: 'African states that became independent in 1960',
    lines: [
      'Fourteen had been under French administration. The other three were Nigeria, the Belgian Congo and Somalia.',
      'In one year the map of Africa changed more than in the half-century before it.',
    ],
    date: '1960',
    where: { name: 'Africa', at: [17, 5] },
    source: 'Wikipedia: Year of Africa; French Cameroon; French Togoland',
    more: [
      {
        label: 'Why all at once',
        paras: [
          'Britain and France were broke after WWII, and the war in Algeria showed France how costly holding on could be.',
          'Independence movements had grown strong, and both superpowers, for their own reasons, opposed old-style empires.',
        ],
        facts: [
          { k: 'French-administered', v: '14' },
          { k: 'Most people', v: 'Nigeria' },
          { k: 'First of 1960', v: 'Cameroon' },
        ],
      },
    ],
  },
];

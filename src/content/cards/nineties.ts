import type { CardData } from '../types';

export const nineties: CardData[] = [
  {
    id: 'nineties-web',
    type: 'story',
    era: 'nineties',
    kicker: 'CERN · Geneva',
    headline: 'CERN gives the World Wide Web away for free',
    lines: [
      'Tim Berners-Lee invented the web at CERN, the particle physics lab near Geneva, so scientists could share documents.',
      'In 1993 CERN put the web’s software in the public domain. Anyone could build on it without paying a cent.',
    ],
    date: '30 April 1993',
    where: { name: 'CERN, Geneva', at: [6.05, 46.23] },
    source: 'Wikipedia: World Wide Web; Tim Berners-Lee; Gopher (protocol)',
    more: [
      {
        label: 'What happened',
        paras: [
          'In March 1989 Berners-Lee wrote a proposal for linked documents. His boss, Mike Sendall, scribbled on the cover: “Vague but exciting”.',
          'The first website, info.cern.ch, was running at CERN by the end of 1990. Berners-Lee announced the web on the internet in August 1991.',
        ],
      },
      {
        label: 'Why free mattered',
        paras: [
          'The web had rivals. In 1993 the University of Minnesota said it might charge licence fees for its system, Gopher. Developers took the hint.',
          'Because the web cost nothing to use or build on, it won. Within a few years it had swallowed almost everything else online.',
        ],
        facts: [
          { k: 'Proposal', v: 'Mar 1989' },
          { k: 'First site', v: '1990' },
          { k: 'Free for all', v: '30 Apr 1993' },
        ],
      },
    ],
  },
  {
    id: 'nineties-which-first',
    type: 'swipe',
    era: 'nineties',
    mode: 'first',
    kicker: 'Which came first?',
    headline: 'The 90s: which came first?',
    where: { name: 'Maastricht', at: [5.69, 50.85] },
    source: 'Wikipedia: Dissolution of the Soviet Union; Dolly (sheep); Google; Good Friday Agreement; Enlargement of NATO; Maastricht Treaty; Channel Tunnel',
    items: [
      { text: 'Berlin Wall falls | USSR collapses', answer: true, note: 'The Wall fell on 9 November 1989. The Soviet Union was dissolved on 26 December 1991.' },
      { text: 'Google founded | Dolly the sheep born', answer: false, note: 'Dolly, the first mammal cloned from an adult cell, was born in July 1996. Google was founded in September 1998.' },
      { text: 'Maastricht Treaty signed | Channel Tunnel opens', answer: true, note: 'The treaty that created the EU was signed in February 1992. The tunnel opened in May 1994.' },
      { text: 'Poland joins NATO | Good Friday Agreement', answer: false, note: 'The Good Friday Agreement was signed in April 1998. Poland, Czechia and Hungary joined NATO in March 1999.' },
    ],
  },
];

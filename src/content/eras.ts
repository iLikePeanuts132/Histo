import type { Era, EraId } from './types';

export const eras: Record<EraId, Era> = {
  wwi:       { id: 'wwi',       name: 'First World War',       years: '1914–1918', paper: '#e9dcc0', style: 'Letterpress broadsheet, halftone, telegrams' },
  interwar:  { id: 'interwar',  name: 'Interwar & Depression', years: '1919–1939', paper: '#e4ded0', style: 'Tabloid newsprint and stock-ticker tape' },
  wwii:      { id: 'wwii',      name: 'Second World War',      years: '1939–1945', paper: '#efe6d2', style: 'Three-colour propaganda poster' },
  earlycw:   { id: 'earlycw',   name: 'Early Cold War',        years: '1945–1962', paper: '#f1e9d6', style: 'Constructivist diagonals, red and black' },
  decol:     { id: 'decol',     name: 'Decolonisation',        years: '1945–1975', paper: '#f4eee2', style: 'Commemorative postage stamps' },
  sixties:   { id: 'sixties',   name: 'The 60s & 70s',         years: '1960–1979', paper: '#f7f5ef', style: 'Swiss grid and pop colour blocks' },
  latecw:    { id: 'latecw',    name: 'Late Cold War & 1989',  years: '1979–1991', paper: '#dcdad3', style: 'Samizdat photocopy and stencil' },
  nineties:  { id: 'nineties',  name: '90s Globalisation',     years: '1991–2000', paper: '#0b0f0c', style: 'CRT phosphor, VHS and magazine cut-outs' },
  noughties: { id: 'noughties', name: '9/11 & the 2000s',      years: '2001–2007', paper: '#0e1a2b', style: '24-hour news: lower thirds and tickers' },
  crash:     { id: 'crash',     name: 'The 2008 Crisis',       years: '2007–2012', paper: '#f2dfd3', style: 'Salmon financial paper and falling charts' },
  today:     { id: 'today',     name: '2010s to Today',        years: '2010–',     paper: '#f6f5f1', style: 'Editorial data graphics' },
};

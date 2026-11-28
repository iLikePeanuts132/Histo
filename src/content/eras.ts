import type { Era, EraId } from './types';

export const eras: Record<EraId, Era> = {
  wwi:       { id: 'wwi',       name: 'First World War',            years: '1914–1918', theme: 'newsprint',      paper: '#e9dcc0' },
  interwar:  { id: 'interwar',  name: 'Interwar & Depression',      years: '1919–1939', theme: 'newsprint',      paper: '#e9dcc0' },
  wwii:      { id: 'wwii',      name: 'Second World War',           years: '1939–1945', theme: 'poster',         paper: '#efe6d2' },
  earlycw:   { id: 'earlycw',   name: 'Early Cold War',             years: '1945–1962', theme: 'constructivist', paper: '#dcdad3' },
  decol:     { id: 'decol',     name: 'Decolonisation',             years: '1945–1975', theme: 'editorial',      paper: '#f6f5f1' },
  sixties:   { id: 'sixties',   name: 'The 60s & 70s',              years: '1960–1979', theme: 'editorial',      paper: '#f6f5f1' },
  latecw:    { id: 'latecw',    name: 'Late Cold War & 1989',       years: '1979–1991', theme: 'constructivist', paper: '#dcdad3' },
  nineties:  { id: 'nineties',  name: '90s Globalisation',          years: '1991–2000', theme: 'editorial',      paper: '#f6f5f1' },
  noughties: { id: 'noughties', name: '9/11 & the 2000s',           years: '2001–2007', theme: 'editorial',      paper: '#f6f5f1' },
  crash:     { id: 'crash',     name: 'The 2008 Crisis',            years: '2007–2012', theme: 'editorial',      paper: '#f6f5f1' },
  today:     { id: 'today',     name: '2010s to Today',             years: '2010–',     theme: 'editorial',      paper: '#f6f5f1' },
};

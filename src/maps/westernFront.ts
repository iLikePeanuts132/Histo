// Hand-simplified geography for the Western Front map. [lon, lat] pairs.
// Schematic only: good enough to show where the lines were, not a survey map.

export const view = { lonMin: 0, lonMax: 7.6, latMax: 51.65, latMin: 47.3, k: 47.5 };
const ky = view.k * 1.54; // 1 / cos(49.5°): keeps shapes from looking squashed

export const project = ([lon, lat]: [number, number]): [number, number] => [
  +((lon - view.lonMin) * view.k).toFixed(1),
  +((view.latMax - lat) * ky).toFixed(1),
];
export const width = (view.lonMax - view.lonMin) * view.k;
export const height = (view.latMax - view.latMin) * ky;

export const toPath = (pts: [number, number][]) =>
  pts.map((p, i) => `${i ? 'L' : 'M'}${project(p).join(' ')}`).join('');

/** Channel / North Sea coast, south-west to north-east. */
export const coast: [number, number][] = [
  [0, 49.42], [0.1, 49.49], [0.37, 49.76], [1.08, 49.93], [1.38, 50.06], [1.6, 50.2],
  [1.56, 50.4], [1.6, 50.73], [1.58, 50.87], [1.86, 50.95], [2.38, 51.04], [2.75, 51.15],
  [2.92, 51.23], [3.2, 51.33], [3.6, 51.42], [3.95, 51.65],
];

/** France–Belgium–Luxembourg border, west to east. */
export const belgianBorder: [number, number][] = [
  [2.55, 51.09], [2.65, 50.82], [3.0, 50.77], [3.15, 50.78], [3.3, 50.5], [3.65, 50.45],
  [4.1, 50.3], [4.2, 50.0], [4.5, 49.95], [4.8, 50.15], [4.87, 49.8], [5.3, 49.65], [5.8, 49.54], [6.35, 49.46],
];

/** France–Germany border of 1871–1918 (Alsace-Lorraine was German). */
export const germanBorder: [number, number][] = [
  [5.95, 49.5], [6.0, 49.25], [5.95, 49.0], [6.1, 48.82], [6.35, 48.62], [6.85, 48.45],
  [7.05, 48.3], [7.1, 48.0], [7.0, 47.7], [7.1, 47.5],
];

export const cities: { name: string; at: [number, number]; anchor?: 'start' | 'end' }[] = [
  { name: 'Paris', at: [2.35, 48.86] },
  { name: 'Amiens', at: [2.3, 49.89], anchor: 'end' },
  { name: 'Ypres', at: [2.88, 50.85], anchor: 'end' },
  { name: 'Reims', at: [4.03, 49.26] },
  { name: 'Verdun', at: [5.38, 49.16], anchor: 'end' },
  { name: 'Brussels', at: [4.35, 50.85] },
  { name: 'Metz', at: [6.18, 49.12] },
];

export const labels: { text: string; at: [number, number]; kind: 'country' | 'sea' }[] = [
  { text: 'FRANCE', at: [1.6, 48.3], kind: 'country' },
  { text: 'BELGIUM', at: [4.3, 50.55], kind: 'country' },
  { text: 'GERMANY', at: [6.4, 50.2], kind: 'country' },
  { text: 'Channel', at: [0.45, 50.5], kind: 'sea' },
];

/** Area behind the German lines: the front line closed off along the east and north edges. */
export const occupied = (line: [number, number][]) => {
  const first = line[0];
  const pts: [number, number][] = [...line, [8, 47.3], [8, 51.7], [first[0], 51.7]];
  return toPath(pts) + 'Z';
};

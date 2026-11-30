import type { Bi } from '../../localize';
import { wwiMore } from './wwi';
import { interwarMore } from './interwar';
import { wwiiMore } from './wwii';

/** Newer cards, English and Polish side by side, one file per era. */
export const more: Bi[] = [...wwiMore, ...interwarMore, ...wwiiMore];

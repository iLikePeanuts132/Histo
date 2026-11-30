import type { Bi } from '../../localize';
import { wwiMore } from './wwi';
import { interwarMore } from './interwar';
import { wwiiMore } from './wwii';
import { earlycwMore } from './earlycw';
import { decolMore } from './decol';
import { sixtiesMore } from './sixties';
import { latecwMore } from './latecw';
import { ninetiesMore } from './nineties';
import { noughtiesMore } from './noughties';
import { crashMore } from './crash';
import { todayMore } from './today';

/** Newer cards, English and Polish side by side, one file per era. */
export const more: Bi[] = [...wwiMore, ...interwarMore, ...wwiiMore, ...earlycwMore, ...decolMore, ...sixtiesMore, ...latecwMore, ...ninetiesMore, ...noughtiesMore, ...crashMore, ...todayMore];

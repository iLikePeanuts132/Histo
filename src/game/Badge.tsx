import type { EraId } from '../content/types';
import { eras } from '../content/eras';
import { useT } from '../i18n';

const ORDER: EraId[] = ['wwi', 'interwar', 'wwii', 'earlycw', 'decol', 'sixties', 'latecw', 'nineties', 'noughties', 'crash', 'today'];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
export const eraOrder = ORDER;

/** An era badge: a stamped octagonal seal in the era's own colours. Wrap in `.theme-<era>`. */
export function BadgeSeal({ era, locked = false, size = 120 }: { era: EraId; locked?: boolean; size?: number }) {
  const t = useT();
  const i = ORDER.indexOf(era);
  const oct = 'M35 4h50l31 31v50l-31 31H35L4 85V35Z';
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`seal ${locked ? 'is-locked' : ''}`} role="img"
      aria-label={`${t.eraNames[era]} ${locked ? `(${t.locked})` : ''}`}>
      <path d={oct} className="seal-fill" />
      <path d={oct} className="seal-ring" transform="translate(60 60) scale(0.86) translate(-60 -60)" />
      <text x="60" y="66" textAnchor="middle" className="seal-num">{ROMAN[i]}</text>
      <text x="60" y="88" textAnchor="middle" className="seal-years">{eras[era].years}</text>
      <path d="M30 40h60" className="seal-rule" />
    </svg>
  );
}

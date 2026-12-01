import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCalm } from '../game/calm';
import type { MapCardData } from '../content/types';
import * as geo from '../maps/westernFront';
import { ease } from '../lib/motion';
import { useT } from '../i18n';

/** Motion pattern 2 — redraw: each new line draws itself; the previous one stays as a ghost. */
export default function MapCard({ card, active }: { card: MapCardData; active: boolean }) {
  const [f, setF] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useCalm();
  const t = useT();
  const frame = card.frames[f];
  const prev = f > 0 ? card.frames[f - 1] : null;

  // Auto-play through the frames once when the card arrives. Any tap takes over.
  useEffect(() => {
    if (!active || !auto) return;
    if (f >= card.frames.length - 1) { setAuto(false); return; }
    const id = setTimeout(() => setF((n) => n + 1), reduce ? 3500 : 2600);
    return () => clearTimeout(id);
  }, [active, auto, f, card.frames.length, reduce]);

  const pick = (i: number) => { setAuto(false); setF(i); };

  return (
    <>
      <h1 className="map-headline print" style={{ ['--d' as string]: 0 }}>{card.headline}</h1>
      <div className="map-wrap">
        <svg viewBox={`0 0 ${geo.width} ${geo.height}`} className="map" role="img"
          aria-label={`${t.mapAria}: ${frame.label}. ${frame.caption}`}>
          <defs>
            <pattern id={`hatch-${card.id}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" className="map-hatch" />
            </pattern>
            <pattern id={`sea-${card.id}`} width="5" height="5" patternUnits="userSpaceOnUse">
              <circle cx="2.5" cy="2.5" r="0.7" className="map-sea-dot" />
            </pattern>
          </defs>

          {/* sea */}
          <path d={geo.toPath([...geo.coast, [0, 51.7]]) + 'Z'} fill={`url(#sea-${card.id})`} />

          {/* occupied area */}
          <AnimatePresence>
            <motion.path
              key={`occ-${f}`}
              d={geo.occupied(frame.line)}
              fill={`url(#hatch-${card.id})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          </AnimatePresence>
          {/* clip the hatch at the coast by repainting the sea on top */}
          <path d={geo.toPath([...geo.coast, [0, 51.7]]) + 'Z'} className="map-sea-mask" />
          <path d={geo.toPath([...geo.coast, [0, 51.7]]) + 'Z'} fill={`url(#sea-${card.id})`} />

          <path d={geo.toPath(geo.coast)} className="map-coast" />
          <path d={geo.toPath(geo.belgianBorder)} className="map-border" />
          <path d={geo.toPath(geo.germanBorder)} className="map-border" />

          {geo.labels.map((l) => {
            const [x, y] = geo.project(l.at);
            return <text key={l.text} x={x} y={y} className={`map-label is-${l.kind}`}>{t.map[l.text] ?? l.text}</text>;
          })}

          {prev && <path d={geo.toPath(prev.line)} className="map-ghost" />}
          <motion.path
            key={`line-${f}`}
            d={geo.toPath(frame.line)}
            className={`map-front ${frame.tone === 'accent' ? 'is-accent' : ''}`}
            // framer's types miss pathLength on some SVG elements; the runtime supports it
            initial={reduce ? false : ({ pathLength: 0 } as never)}
            animate={{ pathLength: 1 } as never}
            transition={{ duration: 1.1, ease: ease.out }}
          />

          {geo.cities.map((c) => {
            const [x, y] = geo.project(c.at);
            const end = c.anchor === 'end';
            return (
              <g key={c.name}>
                <rect x={x - 2.5} y={y - 2.5} width="5" height="5" className="map-city" />
                <text x={end ? x - 6 : x + 6} y={y + 3.5} textAnchor={end ? 'end' : 'start'} className="map-city-label">{t.map[c.name] ?? c.name}</text>
              </g>
            );
          })}
        </svg>
        <span className="map-note">{t.schematic}</span>
      </div>

      <div className="map-caption" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={f} className="line"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}>
            {frame.caption}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="map-steps" role="tablist" aria-label={t.date}>
        {card.frames.map((fr, i) => (
          <button key={fr.label} role="tab" aria-selected={i === f} className="map-step" data-on={i === f || undefined} onClick={() => pick(i)}>
            {fr.label}
          </button>
        ))}
      </div>
    </>
  );
}

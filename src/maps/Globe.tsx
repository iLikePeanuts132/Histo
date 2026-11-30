import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { geoGraticule10, geoOrthographic, geoPath, type GeoPermissibleObjects } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Place } from '../content/types';
import { useT } from '../i18n';

// Natural Earth 1:110m (public domain), via the world-atlas package. Loaded once, on demand.
let cache: Promise<{ land: GeoPermissibleObjects; borders: GeoPermissibleObjects }> | null = null;
function loadWorld() {
  cache ??= import('world-atlas/countries-110m.json').then((m) => {
    const topo = (m.default ?? m) as unknown as Topology<{ countries: GeometryCollection; land: GeometryCollection }>;
    return {
      land: feature(topo, topo.objects.land) as GeoPermissibleObjects,
      borders: mesh(topo, topo.objects.countries, (a, b) => a !== b) as GeoPermissibleObjects,
    };
  });
  return cache;
}

const SIZE = 300;
const graticule = geoGraticule10();
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

/**
 * A small orthographic globe that spins to the place where the event happened.
 * Motion pattern 2 (redraw): the world turns, then the marker stamps down.
 */
export default function Globe({ place, active }: { place: Place; active: boolean }) {
  const reduce = useReducedMotion();
  const t = useT();
  const [world, setWorld] = useState<Awaited<ReturnType<typeof loadWorld>> | null>(null);
  const target: [number, number] = [-place.at[0], -place.at[1] + 12];
  const [rot, setRot] = useState<[number, number]>([target[0] + 70, target[1] + 8]);
  const [landed, setLanded] = useState(false);
  const spun = useRef(false);

  useEffect(() => { loadWorld().then(setWorld); }, []);

  // Spin once, the first time the globe is on screen.
  useEffect(() => {
    if (!active || !world || spun.current) return;
    spun.current = true;
    if (reduce) { setRot(target); setLanded(true); return; }
    const from = rot;
    const t0 = performance.now();
    const ms = 1500;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const e = easeOut(p);
      setRot([from[0] + (target[0] - from[0]) * e, from[1] + (target[1] - from[1]) * e]);
      if (p < 1) raf = requestAnimationFrame(step);
      else setLanded(true);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, world, reduce]);

  const { path, projection } = useMemo(() => {
    const projection = geoOrthographic()
      .scale(SIZE / 2 - 6)
      .translate([SIZE / 2, SIZE / 2])
      .rotate([rot[0], rot[1], 0])
      .clipAngle(90);
    return { projection, path: geoPath(projection) };
  }, [rot]);

  const pin = projection(place.at);

  return (
    <figure className="globe">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={t.globeAria(place.name)}>
        <defs>
          <pattern id="globe-dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.95" className="globe-dot" />
          </pattern>
        </defs>
        <path d={path({ type: 'Sphere' }) ?? ''} className="globe-sphere" />
        <path d={path(graticule) ?? ''} className="globe-grid" />
        {world && (
          <>
            <path d={path(world.land) ?? ''} className="globe-land" />
            <path d={path(world.land) ?? ''} fill="url(#globe-dots)" />
            <path d={path(world.borders) ?? ''} className="globe-borders" />
          </>
        )}
        <path d={path({ type: 'Sphere' }) ?? ''} className="globe-rim" />
        {pin && landed && (
          <g transform={`translate(${pin[0]} ${pin[1]})`}>
            <g className="globe-pin">
              <rect x="-5" y="-5" width="10" height="10" className="globe-pin-ring" />
              <rect x="-5" y="-5" width="10" height="10" className="globe-pin-core" />
            </g>
          </g>
        )}
      </svg>
      <figcaption className="globe-caption">
        <span className="globe-name">{place.name}</span>
        <span className="globe-coords">
          {Math.abs(place.at[1]).toFixed(1)}°{place.at[1] >= 0 ? 'N' : 'S'} · {Math.abs(place.at[0]).toFixed(1)}°{place.at[0] >= 0 ? 'E' : 'W'}
        </span>
      </figcaption>
    </figure>
  );
}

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
const R = SIZE / 2 - 6;
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

/** Europe is crowded: zoom in there so neighbouring cards don't all show the same globe. */
const inEurope = ([lon, lat]: [number, number]) => lon >= -25 && lon <= 45 && lat >= 34 && lat <= 72;
const EUROPE_ZOOM = 3.2;

/**
 * A small orthographic globe that spins to the place where the event happened.
 * Motion pattern 2 (redraw): the world turns, then the marker stamps down.
 */
export default function Globe({ place, active }: { place: Place; active: boolean }) {
  const reduce = useReducedMotion();
  const t = useT();
  const [world, setWorld] = useState<Awaited<ReturnType<typeof loadWorld>> | null>(null);
  const zoomTo = inEurope(place.at) ? EUROPE_ZOOM : 1;
  const target: [number, number] = [-place.at[0], -place.at[1] + 12 / zoomTo];
  const [rot, setRot] = useState<[number, number]>([target[0] + 70, target[1] + 8]);
  const [zoom, setZoom] = useState(1);
  const [landed, setLanded] = useState(false);
  const spun = useRef(false);

  useEffect(() => { loadWorld().then(setWorld); }, []);

  // Spin once, the first time the globe is on screen.
  useEffect(() => {
    if (!active || !world || spun.current) return;
    spun.current = true;
    if (reduce) { setRot(target); setZoom(zoomTo); setLanded(true); return; }
    const from = rot;
    const t0 = performance.now();
    const ms = zoomTo > 1 ? 1800 : 1500;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const e = easeOut(p);
      setRot([from[0] + (target[0] - from[0]) * e, from[1] + (target[1] - from[1]) * e]);
      // spin first, then lean in
      if (zoomTo > 1) setZoom(1 + (zoomTo - 1) * easeInOut(Math.max(0, (p - 0.35) / 0.65)));
      if (p < 1) raf = requestAnimationFrame(step);
      else setLanded(true);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, world, reduce]);

  const { path, projection } = useMemo(() => {
    const projection = geoOrthographic()
      .scale(R * zoom)
      .translate([SIZE / 2, SIZE / 2])
      .rotate([rot[0], rot[1], 0])
      .clipAngle(90);
    return { projection, path: geoPath(projection) };
  }, [rot, zoom]);

  const pin = projection(place.at);

  return (
    <figure className="globe">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={t.globeAria(place.name)}>
        <defs>
          <pattern id="globe-dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.95" className="globe-dot" />
          </pattern>
          <clipPath id="globe-lens"><circle cx={SIZE / 2} cy={SIZE / 2} r={R} /></clipPath>
        </defs>
        {/* zoomed in, the globe is seen through a round lens the size of the whole globe */}
        <circle cx={SIZE / 2} cy={SIZE / 2} r={R} className="globe-sphere" />
        <g clipPath="url(#globe-lens)">
        <path d={path(graticule) ?? ''} className="globe-grid" />
        {world && (
          <>
            <path d={path(world.land) ?? ''} className="globe-land" />
            <path d={path(world.land) ?? ''} fill="url(#globe-dots)" />
            <path d={path(world.borders) ?? ''} className="globe-borders" />
          </>
        )}
        </g>
        <circle cx={SIZE / 2} cy={SIZE / 2} r={R} className="globe-rim" />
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

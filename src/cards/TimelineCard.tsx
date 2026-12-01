import { useEffect, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useMotionValue, useMotionValueEvent, useTransform, useVelocity } from 'framer-motion';
import { useCalm } from '../game/calm';
import type { TimelineCardData } from '../content/types';
import { ease } from '../lib/motion';
import { Burst } from '../game/Burst';
import { useT } from '../i18n';
import { useCardGame } from '../game/cardGame';
import { XP } from '../game/store';
import { Arrow } from '../game/icons';

export function TimelineCard({ card, active }: { card: TimelineCardData; active: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(card.events[0].t);
  const [touched, setTouched] = useState(false);
  const reduce = useCalm();
  const t9 = useT();
  const game = useCardGame(card);
  const span = card.end - card.start;
  const pct = (v: number) => ((v - card.start) / span) * 100;

  const idx = Math.max(0, card.events.reduce((acc, e, i) => (e.t <= t + 1e-6 ? i : acc), 0));
  const ev = card.events[idx];

  /* The handle and the fill follow one motion value (percent along the track).
     Dragging sets it directly; the arrow buttons glide it there on a soft spring. */
  const dragging = useRef(false);
  const pos = useMotionValue(pct(t));
  useEffect(() => {
    const target = pct(t);
    if (dragging.current || reduce) { pos.set(target); return; }
    const c = animate(pos, target, { type: 'spring', stiffness: 140, damping: 20, mass: 0.9 });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, reduce]);
  const railX = useTransform(pos, (v) => `${v}%`);
  const fillScale = useTransform(pos, (v) => v / 100);
  // a little stretch in the direction of travel, settling back to square on arrival
  const speed = useVelocity(pos);
  const stretchX = useTransform(speed, (v) => 1 + Math.min(Math.abs(v) / 260, 0.45));
  const stretchY = useTransform(speed, (v) => 1 - Math.min(Math.abs(v) / 900, 0.14));
  // dots light up as the handle actually passes them
  const [reached, setReached] = useState(pct(t));
  useMotionValueEvent(pos, 'change', (v) => setReached(v));

  const fromX = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    setT(card.start + p * span);
  };
  const onDown = (e: React.PointerEvent) => {
    setTouched(true);
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    fromX(e.clientX);
  };
  const onMove = (e: React.PointerEvent) => {
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) fromX(e.clientX);
  };
  const onUp = () => { dragging.current = false; };
  const step = (d: 1 | -1) => {
    setTouched(true);
    dragging.current = false;
    const n = Math.min(card.events.length - 1, Math.max(0, idx + d));
    setT(card.events[n].t);
  };

  // Hint: nudge the handle once when the card arrives, until the user touches it.
  const [nudge, setNudge] = useState(false);
  useEffect(() => {
    if (!active || touched || reduce) return;
    const id = setTimeout(() => setNudge(true), 900);
    return () => clearTimeout(id);
  }, [active, touched, reduce]);

  const ticks = card.ticks ?? [];
  if (!card.ticks) for (let y = Math.ceil(card.start); y <= Math.floor(card.end); y++) ticks.push({ t: y, label: String(y) });
  const atEnd = touched && idx === card.events.length - 1;
  useEffect(() => {
    if (atEnd) game.reward('timeline', XP.timeline, track.current?.querySelector('.tl-handle'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atEnd]);

  return (
    <>
      <h1 className="tl-headline print" style={{ ['--d' as string]: 0 }}>{card.headline}</h1>

      <div className="tl-event" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: ease.print }}
          >
            <p className="tl-date">{ev.date}</p>
            <p className="tl-title">{ev.title}</p>
            <p className="line">{ev.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="tl-track"
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label={card.ticks ? t9.date : t9.year}
        aria-valuemin={card.start}
        aria-valuemax={card.end}
        aria-valuenow={Math.round(t * 100) / 100}
        aria-valuetext={`${ev.date}: ${ev.title}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        style={{ touchAction: 'pan-y' }}
      >
        <div className="tl-rail" />
        <motion.div className="tl-fill" style={{ scaleX: fillScale }} />
        {card.events.map((e, i) => (
          <span key={i} className="tl-dot" data-on={pct(e.t) <= reached + 0.5 || undefined} style={{ left: `${pct(e.t)}%` }} />
        ))}
        {ticks.map((y) => (
          <span key={y.t} className="tl-year" style={{ left: `${pct(y.t)}%` }}>{y.label}</span>
        ))}
        {atEnd && !card.sober && <span className="burst-anchor tl-end-burst" style={{ left: `${pct(t)}%` }}><Burst /></span>}
        <motion.span className="tl-handle-rail" style={{ x: railX }} aria-hidden="true">
          <motion.span
            className="tl-handle"
            style={{ scaleX: stretchX, scaleY: stretchY }}
            animate={nudge && !touched ? { x: [0, 14, 0, 14, 0] } : { x: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
        </motion.span>
      </div>

      <div className="tl-steps">
        <button className="step-btn" onClick={() => step(-1)} disabled={idx === 0} aria-label={t9.prevEvent}><Arrow dir="left" /></button>
        <span className="tl-count">{idx + 1} / {card.events.length}</span>
        <button className="step-btn" onClick={() => step(1)} disabled={idx === card.events.length - 1} aria-label={t9.nextEvent}><Arrow /></button>
      </div>
    </>
  );
}

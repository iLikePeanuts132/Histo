import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { CardData } from '../content/types';
import { useGame } from './store';
import { Bookmark, Heart } from './icons';
import { Burst } from './Burst';
import { sfx } from './sound';
import { useT } from '../i18n';

/** Like + save, in the card footer. */
export function CardActions({ card }: { card: CardData }) {
  const liked = useGame((s) => !!s.likes[card.id]);
  const saved = useGame((s) => !!s.saved[card.id]);
  const toggleLike = useGame((s) => s.toggleLike);
  const toggleSave = useGame((s) => s.toggleSave);
  const [likeKey, setLikeKey] = useState(0);
  const [saveKey, setSaveKey] = useState(0);
  const t = useT();

  return (
    <div className="actions">
      {!card.sober && (
        <button className="act" aria-pressed={liked} aria-label={t.like} data-no-ink
          onClick={() => { if (toggleLike(card.id)) { setLikeKey((k) => k + 1); sfx.like(); } }}>
          <motion.span key={`l${likeKey}`} className="act-ico" initial={likeKey ? { scale: 0.4 } : false}
            animate={{ scale: [0.4, 1.35, 1] }} transition={{ duration: 0.45, ease: [0.2, 0.9, 0.25, 1.2] }}>
            <Heart on={liked} />
          </motion.span>
          {likeKey > 0 && liked && <Burst key={likeKey} />}
        </button>
      )}
      <button className="act" aria-pressed={saved} aria-label={saved ? t.unsave : t.save} data-no-ink
        onClick={() => { if (toggleSave(card.id) && !card.sober) { setSaveKey((k) => k + 1); sfx.good(); } }}>
        <motion.span key={`s${saveKey}`} className="act-ico" initial={saveKey ? { y: -10, scale: 0.6 } : false}
          animate={{ y: 0, scale: [0.6, 1.25, 1] }} transition={{ duration: 0.45, ease: [0.2, 0.9, 0.25, 1.2] }}>
          <Bookmark on={saved} />
        </motion.span>
      </button>
    </div>
  );
}

/** Double-tap anywhere that isn't a control: like, with a big stamped heart where the finger was. */
export function useDoubleTapLike(card: CardData) {
  const toggleLike = useGame((s) => s.toggleLike);
  const liked = useGame((s) => !!s.likes[card.id]);
  const last = useRef({ t: 0, x: 0, y: 0 });
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (card.sober) return;
    if ((e.target as Element).closest('button, a, [role="slider"], .swipe-item, .map, input')) return;
    const now = performance.now();
    const l = last.current;
    const close = Math.hypot(e.clientX - l.x, e.clientY - l.y) < 40;
    if (now - l.t < 320 && close) {
      const r = e.currentTarget.getBoundingClientRect();
      const h = { id: now, x: e.clientX - r.left, y: e.clientY - r.top };
      setHearts((hs) => [...hs, h]);
      setTimeout(() => setHearts((hs) => hs.filter((q) => q.id !== h.id)), 900);
      if (!liked) toggleLike(card.id);
      sfx.like();
      last.current = { t: 0, x: 0, y: 0 };
    } else {
      last.current = { t: now, x: e.clientX, y: e.clientY };
    }
  };

  const layer = (
    <AnimatePresence>
      {hearts.map((h) => (
        <motion.span key={h.id} className="dbl-heart" style={{ left: h.x, top: h.y }}
          initial={{ scale: 0, rotate: -18, opacity: 1 }}
          animate={{ scale: [0, 1.5, 1.15, 1.3], rotate: [-18, 8, -4, 0], opacity: [1, 1, 1, 0], y: [0, 0, 0, -40] }}
          transition={{ duration: 0.85, times: [0, 0.3, 0.55, 1] }}>
          <Heart on />
          <Burst />
        </motion.span>
      ))}
    </AnimatePresence>
  );
  return { onPointerUp, layer };
}

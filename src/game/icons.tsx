/* Hand-drawn icons. Square-ish, ink-stamp weight, to sit with the print aesthetic. */

export function Flame({ tier = 1, lit = true }: { tier?: number; lit?: boolean }) {
  return (
    <svg viewBox="0 0 24 28" className={`flame tier-${tier} ${lit ? 'is-lit' : 'is-out'}`} aria-hidden="true">
      <g className="flame-body">
        <path
          className="flame-outer"
          d="M12 1.5c1 4.2 4.2 6.3 6.3 9.6 1.9 3 2.2 6.6.6 9.6A8.2 8.2 0 0 1 12 26.5a8.2 8.2 0 0 1-6.9-5.8c-1.1-3.2-.2-6.4 1.7-8.7.3 2.1 1.3 3.6 2.8 4.2-.9-5.1.6-10 2.4-14.7Z"
        />
        <path
          className="flame-inner"
          d="M12.3 12.2c.6 2.4 2.6 3.6 3.2 5.9.6 2.6-.9 5.5-3.5 6-2.8.5-5.1-1.8-4.7-4.5.2-1.5 1-2.6 2.1-3.4.1 1 .6 1.8 1.3 2.1-.4-2.1.5-4.2 1.6-6.1Z"
        />
      </g>
    </svg>
  );
}

export function Heart({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`ico heart ${on ? 'is-on' : ''}`} aria-hidden="true">
      <path d="M12 21 3.4 12.6a5.2 5.2 0 0 1 0-7.4 5 5 0 0 1 7.2 0L12 6.6l1.4-1.4a5 5 0 0 1 7.2 0 5.2 5.2 0 0 1 0 7.4Z" />
    </svg>
  );
}

export function Bookmark({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`ico bookmark ${on ? 'is-on' : ''}`} aria-hidden="true">
      <path d="M5.5 2.5h13v19L12 16.4l-6.5 5.1Z" />
    </svg>
  );
}

export function Stack() {
  return (
    <svg viewBox="0 0 24 24" className="ico stack" aria-hidden="true">
      <path d="M3 5.5h18M3 12h18M3 18.5h12" />
    </svg>
  );
}

/** Small inline arrow for buttons: sized to the text around it. */
export function Arrow({ dir = 'right' }: { dir?: 'right' | 'left' | 'down' | 'up' }) {
  const rot = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg viewBox="0 0 24 24" className="ico ico-inline" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M3.5 12.3h15.5M13 5.8l6.5 6.5-6.5 6.4" />
    </svg>
  );
}

export function Close() {
  return (
    <svg viewBox="0 0 24 24" className="ico ico-close" aria-hidden="true">
      <path d="M5.5 5.8 18.4 18.5M18.3 5.6 5.7 18.4" />
    </svg>
  );
}

/** Streak freeze: an ice crystal. */
export function Freeze({ on = true }: { on?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`ico freeze ${on ? '' : 'is-off'}`} aria-hidden="true">
      <path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.3 3.9 12 6.4l2.7-2.5M9.3 20.1 12 17.6l2.7 2.5" />
    </svg>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" className="ico check" aria-hidden="true">
      <path d="M3.5 12.8 9.2 18.4 20.6 5.8" />
    </svg>
  );
}

/** Settings: a cog with eight square teeth, stamped like the other icons. */
export function Gear() {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 24 24" className="ico gear" aria-hidden="true">
      {teeth.map((a) => (
        <path key={a} d="M10.6 2.6h2.8v3.2h-2.8Z" transform={`rotate(${a} 12 12)`} className="gear-tooth" />
      ))}
      <circle cx="12" cy="12" r="6.6" />
      <circle cx="12" cy="12" r="2.4" />
    </svg>
  );
}

/** First-run: a phone with the next card coming up from below. */
export function SwipeUp() {
  return (
    <svg viewBox="0 0 48 48" className="ico ico-guide" aria-hidden="true">
      <rect x="12" y="3.5" width="24" height="41" rx="3.5" />
      <path d="M17 37.5h14M17 41h9" className="guide-faint" />
      <g className="guide-move guide-up">
        <path d="M24 30.5V12.5M18 18.3l6-6 6 6" />
      </g>
    </svg>
  );
}

/** First-run: a phone with a page sliding in from the right. */
export function SwipeSide() {
  return (
    <svg viewBox="0 0 48 48" className="ico ico-guide" aria-hidden="true">
      <rect x="12" y="3.5" width="24" height="41" rx="3.5" />
      <path d="M36 12.5h6.5v23H36" className="guide-faint" />
      <g className="guide-move guide-side">
        <path d="M31.5 24H15.5M21.3 18l-6 6 6 6" />
      </g>
    </svg>
  );
}

/** Safari's Share button: a box with an arrow leaving it. */
export function Share() {
  return (
    <svg viewBox="0 0 24 24" className="ico ico-inline ico-share" aria-hidden="true">
      <path d="M8.6 9.4H6v11.1h12V9.4h-2.6M12 2.8v11.6M8.2 6.4 12 2.8l3.8 3.6" />
    </svg>
  );
}

/** "Add to Home Screen": a rounded square with a plus. */
export function AddHome() {
  return (
    <svg viewBox="0 0 24 24" className="ico ico-inline" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="3.5" />
      <path d="M12 8.3v7.4M8.3 12h7.4" />
    </svg>
  );
}

/** Search: a magnifier with a square-cut handle. */
export function Search() {
  return (
    <svg viewBox="0 0 24 24" className="ico ico-search" aria-hidden="true">
      <circle cx="10.2" cy="10.2" r="6.2" />
      <path d="M14.8 14.8 20.6 20.6" />
    </svg>
  );
}

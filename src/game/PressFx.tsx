import { useEffect } from 'react';
import { sfx } from './sound';
import { useGame } from './store';

const SEL = 'button, [role="button"], [role="tab"], .press';

/**
 * One global handler gives every button the same tactile feel (our stand-in for haptics,
 * since iOS Safari has no Vibration API):
 *   press   → squeeze in fast (CSS .is-pressed)
 *   release → spring back with a small overshoot
 *   + a ring of ink spreading from the finger, and an optional click sound.
 */
export function PressFx() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current: HTMLElement | null = null;

    const release = () => {
      if (!current) return;
      const el = current;
      current = null;
      el.classList.remove('is-pressed');
      el.classList.add('is-released');
      setTimeout(() => el.classList.remove('is-released'), 420);
    };

    const down = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(SEL);
      if (!el || (el as HTMLButtonElement).disabled || el.getAttribute('aria-disabled') === 'true') return;
      current = el;
      el.classList.remove('is-released');
      el.classList.add('is-pressed');
      if (!el.closest('[data-sober]')) sfx.tap();
      if (reduce.matches || useGame.getState().calm || el.dataset.noInk !== undefined) return;

      const r = el.getBoundingClientRect();
      const clip = document.createElement('span');
      clip.className = 'press-ink';
      const dot = document.createElement('span');
      const size = Math.hypot(r.width, r.height) * 2;
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left - size / 2}px`;
      dot.style.top = `${e.clientY - r.top - size / 2}px`;
      clip.appendChild(dot);
      el.appendChild(clip);
      setTimeout(() => clip.remove(), 650);
    };

    document.addEventListener('pointerdown', down, { passive: true });
    document.addEventListener('pointerup', release, { passive: true });
    document.addEventListener('pointercancel', release, { passive: true });
    window.addEventListener('blur', release);
    return () => {
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', release);
      document.removeEventListener('pointercancel', release);
      window.removeEventListener('blur', release);
    };
  }, []);
  return null;
}

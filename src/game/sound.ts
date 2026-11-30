import { useGame } from './store';

/**
 * Tiny synthesised sounds (no audio files). Off by default; the AudioContext is only
 * created after the user turns sound on, which is itself a tap, so iOS allows it.
 */
let ctx: AudioContext | null = null;
function ac() {
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.08, delay = 0, slideTo?: number) {
  if (!useGame.getState().sound) return;
  const a = ac();
  if (!a) return;
  const t = a.currentTime + delay;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export const sfx = {
  /** every button press: a dry little click */
  tap: () => tone(1800, 0.03, 'square', 0.025),
  good: () => { tone(660, 0.09, 'triangle', 0.07); tone(990, 0.14, 'triangle', 0.07, 0.07); },
  bad: () => tone(180, 0.18, 'sawtooth', 0.04, 0, 110),
  combo: (n: number) => { const f = 520 + Math.min(n, 10) * 60; tone(f, 0.08, 'triangle', 0.07); tone(f * 1.5, 0.12, 'triangle', 0.06, 0.06); },
  badge: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.07, i * 0.09)),
  like: () => tone(880, 0.07, 'sine', 0.06, 0, 1320),
  page: () => tone(1200, 0.025, 'sine', 0.02),
};

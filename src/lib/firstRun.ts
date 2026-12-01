import { storage } from './storage';
import { changelog, type Release } from '../content/changelog';

/** Set once the first-run screen has been finished or skipped. */
export const ONBOARD_KEY = 'histo.onboarded';
/** The last app version whose "what's new" notice this reader has had. */
export const SEEN_VERSION_KEY = 'histo.seenVersion';

// Read before the game store saves anything: someone with saved progress is not new.
const hasProgress = storage.get('histo.game.v1') !== null;

/** Brand-new reader: no saved progress, never saw the first-run screen. */
export const isFirstRun = !hasProgress && storage.get(ONBOARD_KEY) === null;

export function finishFirstRun() {
  storage.set(ONBOARD_KEY, '1');
}

/**
 * The release notes to show once after an update, or null.
 * Brand-new readers never get them: they're marked as up to date instead.
 */
export function takeWhatsNew(): Release | null {
  const seen = storage.get(SEEN_VERSION_KEY);
  // only for an update: same or newer (a rolled-back deploy) shows nothing
  if (seen !== null && compareVersions(seen, __APP_VERSION__) >= 0) return null;
  storage.set(SEEN_VERSION_KEY, __APP_VERSION__);
  if (!hasProgress) return null;
  return changelog.find((r) => r.version === __APP_VERSION__) ?? null;
}

/** iPhone or iPad Safari, not opened from the Home Screen: the only place the install steps apply. */
export function canInstallFromSafari(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = (navigator as Navigator & { standalone?: boolean }).standalone === true
    || (typeof matchMedia !== 'undefined' && matchMedia('(display-mode: standalone)').matches);
  return ios && !standalone;
}

/** -1, 0 or 1, comparing "0.2.0"-style versions part by part. */
export function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] || 0, y = pb[i] || 0;
    if (x !== y) return x < y ? -1 : 1;
  }
  return 0;
}

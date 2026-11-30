import { useEffect, useState } from 'react';

/** Tablet / laptop: enough room for a second column. Landscape phones stay single-column. */
export const WIDE_QUERY = '(min-width: 740px) and (min-height: 560px)';

export function useWide() {
  const get = () => typeof window !== 'undefined' && window.matchMedia(WIDE_QUERY).matches;
  const [wide, setWide] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(WIDE_QUERY);
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}

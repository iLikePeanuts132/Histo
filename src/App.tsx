import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Feed } from './feed/Feed';
import { allCards, pl } from './content/cards';
import { localize } from './content/localize';
import { LangProvider, useLang } from './i18n';
import { FxLayer } from './game/FxLayer';
// The settings / progress sheet loads only the first time it's opened.
const Sheet = lazy(() => import('./game/Sheet').then((m) => ({ default: m.Sheet })));
import { PressFx } from './game/PressFx';
import { ResumePrompt } from './game/ResumePrompt';
import { useGame } from './game/store';
import { arrange } from './feed/order';

function LocalizedApp() {
  const { lang } = useLang();
  const cards = useMemo(() => localize(allCards, lang, pl), [lang]);
  const feedMode = useGame((s) => s.feedMode);
  const order = useGame((s) => s.order);
  const version = useGame((s) => s.feedVersion);
  const deck = useMemo(() => arrange(cards, feedMode, order), [cards, feedMode, order]);
  const sheetOpen = useGame((s) => s.sheet !== null);
  const [sheetLoaded, setSheetLoaded] = useState(false);
  useEffect(() => { if (sheetOpen) setSheetLoaded(true); }, [sheetOpen]);
  return (
    <>
      {/* a new key rebuilds the feed from the top when the order changes */}
      <Feed key={`${feedMode}-${version}`} cards={deck} />
      <ResumePrompt deck={deck} />
      <FxLayer />
      {(sheetLoaded || sheetOpen) && <Suspense fallback={null}><Sheet cards={cards} /></Suspense>}
      <PressFx />
    </>
  );
}

export function App() {
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <LocalizedApp />
      </MotionConfig>
    </LangProvider>
  );
}

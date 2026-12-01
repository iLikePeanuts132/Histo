import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Feed } from './feed/Feed';
import { allCards, loadDeck } from './content/deck';
import { LangProvider, useLang } from './i18n';
import { FxLayer } from './game/FxLayer';
// The settings / progress sheet loads only the first time it's opened.
const Sheet = lazy(() => import('./game/Sheet').then((m) => ({ default: m.Sheet })));
import { PressFx } from './game/PressFx';
import { ResumePrompt } from './game/ResumePrompt';
import { FirstRun } from './game/FirstRun';
import { WhatsNew } from './game/WhatsNew';
import { useGame } from './game/store';
import { arrange } from './feed/order';

function LocalizedApp() {
  const { lang, setLang } = useLang();
  const [cards, setCards] = useState(allCards);
  useEffect(() => {
    let live = true;
    loadDeck(lang).then((d) => { if (live) setCards(d); })
      // offline and that language was never opened: stay in the one we have
      .catch(() => { if (live) setLang(lang === 'en' ? 'pl' : 'en'); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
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
      <WhatsNew />
      <FxLayer />
      {(sheetLoaded || sheetOpen) && <Suspense fallback={null}><Sheet cards={cards} /></Suspense>}
      <PressFx />
      <FirstRun />
    </>
  );
}

export function App() {
  const calm = useGame((s) => s.calm);
  // CSS reads this for the print-in, sheen and press animations
  useEffect(() => {
    if (calm) document.documentElement.dataset.calm = ''; else delete document.documentElement.dataset.calm;
  }, [calm]);
  return (
    <LangProvider>
      <MotionConfig reducedMotion={calm ? 'always' : 'user'}>
        <LocalizedApp />
      </MotionConfig>
    </LangProvider>
  );
}

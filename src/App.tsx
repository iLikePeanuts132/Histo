import { useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import { Feed } from './feed/Feed';
import { allCards } from './content/cards';
import { pl } from './content/cards/pl';
import { localize } from './content/localize';
import { LangProvider, useLang } from './i18n';

function LocalizedFeed() {
  const { lang } = useLang();
  const cards = useMemo(() => localize(allCards, lang, pl), [lang]);
  return <Feed cards={cards} />;
}

export function App() {
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <LocalizedFeed />
      </MotionConfig>
    </LangProvider>
  );
}

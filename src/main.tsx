import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/big-shoulders-display/800';
import '@fontsource/big-shoulders-display/900';
import '@fontsource/source-serif-4/400';
import '@fontsource/source-serif-4/400-italic';
import '@fontsource/ibm-plex-mono/500';
import '@fontsource/source-serif-4/600';
import '@fontsource/old-standard-tt/700';
import '@fontsource/old-standard-tt/400-italic';
// Era accent faces. @font-face files only download when an era actually uses them.
import '@fontsource/special-elite/400';
import '@fontsource/archivo/500';
import '@fontsource/archivo/800';
import '@fontsource/vt323/400';
import './styles/reset.css';
import './styles/tokens.css';
import './styles/feed.css';
import './styles/eras.css';
import './styles/cards.css';
import './styles/game.css';
import { loadDeck } from './content/deck';
import { initialLang } from './i18n';

// The deck in the reader's language loads first; the store and feed are built from it.
void loadDeck(initialLang()).then(async () => {
  const { App } = await import('./App');
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});

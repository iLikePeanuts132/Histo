import { MotionConfig } from 'framer-motion';
import { Feed } from './feed/Feed';
import { allCards } from './content/cards';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Feed cards={allCards} />
    </MotionConfig>
  );
}

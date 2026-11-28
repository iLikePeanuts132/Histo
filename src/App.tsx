import { MotionConfig } from 'framer-motion';
import { Feed } from './feed/Feed';
import { sampleCards } from './content/cards/sample';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Feed cards={sampleCards} />
    </MotionConfig>
  );
}

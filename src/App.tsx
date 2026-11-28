import { Feed } from './feed/Feed';
import { sampleCards } from './content/sample';

export function App() {
  return <Feed cards={sampleCards} />;
}

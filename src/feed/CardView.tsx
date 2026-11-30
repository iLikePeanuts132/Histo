import { lazy, Suspense } from 'react';
import type { CardData } from '../content/types';
import { CardFrame } from '../cards/CardFrame';
import { StoryCard } from '../cards/StoryCard';
import { ReallyCard } from '../cards/ReallyCard';
import { NumbersCard } from '../cards/NumbersCard';
import { ChainCard } from '../cards/ChainCard';
import { QuizCard } from '../cards/QuizCard';
import { SwipeCard } from '../cards/SwipeCard';
import { TimelineCard } from '../cards/TimelineCard';

const MapCard = lazy(() => import('../cards/MapCard'));

function Body({ card, active }: { card: CardData; active: boolean }) {
  switch (card.type) {
    case 'story': return <StoryCard card={card} />;
    case 'really': return <ReallyCard card={card} />;
    case 'numbers': return <NumbersCard card={card} active={active} />;
    case 'chain': return <ChainCard card={card} />;
    case 'quiz': return <QuizCard card={card} />;
    case 'swipe': return <SwipeCard card={card} />;
    case 'timeline': return <TimelineCard card={card} active={active} />;
    case 'map':
      return (
        <Suspense fallback={<div className="map-wrap" />}>
          <MapCard card={card} active={active} />
        </Suspense>
      );
  }
}

export function CardView({ card, index, total, active }: { card: CardData; index: number; total: number; active: boolean }) {
  return (
    <CardFrame card={card} index={index} total={total} active={active}>
      <Body card={card} active={active} />
    </CardFrame>
  );
}

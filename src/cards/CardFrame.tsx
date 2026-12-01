import { lazy, Suspense, useRef, useState, type ReactNode } from 'react';
import type { CardData, ContextPage } from '../content/types';
import { useWide } from '../lib/useWide';
import { useLang, useT } from '../i18n';
import { Hud, SettingsButton } from '../game/Hud';
import { CardActions, useDoubleTapLike } from '../game/Actions';
import { useCardGame } from '../game/cardGame';
import { sfx } from '../game/sound';
import { Arrow } from '../game/icons';

const Globe = lazy(() => import('../maps/Globe'));

interface Props {
  card: CardData;
  index: number;
  total: number;
  active: boolean;
  children: ReactNode; // the card's main page
}

/** EN | PL switch. Small text, but a 44px tap target. */
function LangSwitch() {
  const { lang, setLang } = useLang();
  const t = useT();
  return (
    <button className="lang-switch" onClick={() => setLang(lang === 'en' ? 'pl' : 'en')} aria-label={t.switchTo}>
      {/* shows the language you can switch to */}
      <span>{lang === 'en' ? 'PL' : 'EN'}</span>
    </button>
  );
}

function MorePage({ m, n, fill = false }: { m: ContextPage; n: number; fill?: boolean }) {
  return (
    <>
      <p className="more-label">
        <span className="more-num">{String(n).padStart(2, '0')}</span> {m.label}
      </p>
      {m.paras.map((p, j) => (
        <p key={j} className="more-para">{p}</p>
      ))}
      {m.facts && (
        <dl className="facts">
          {m.facts.map((f) => (
            <div key={f.k} className="fact">
              <dt>{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
      )}
      {/* short pages: the era's signature graphic fills the space instead of blank paper */}
      {fill && <div className="art art-end" aria-hidden="true" />}
    </>
  );
}

/**
 * Shared chrome for every card.
 * Phone: two axes, both native scroll-snap. Vertical (the feed) = next card,
 *        horizontal (this pager) = more about this card, ending with the globe.
 * Tablet / laptop: main page on the left, globe + all context stacked on the right.
 */
export function CardFrame({ card, index, total, active, children }: Props) {
  const wide = useWide();
  const t = useT();
  const pager = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [srcOpen, setSrcOpen] = useState(false);
  const more = card.more ?? [];
  const hasWhere = !!card.where;
  const pages = 1 + more.length + (hasWhere ? 1 : 0);
  const game = useCardGame(card);
  const dbl = useDoubleTapLike(card);

  const onScroll = () => {
    const el = pager.current;
    if (!el) return;
    const p = Math.round(el.scrollLeft / el.clientWidth);
    if (p !== page) {
      setPage(p);
      if (!card.sober) sfx.page();
      // read to the end of the extra pages: a small reward
      if (p === pages - 1) game.reward('explored', 5, el.querySelector('.more-label'));
    }
  };
  const goTo = (p: number) => {
    const el = pager.current;
    if (el) el.scrollTo({ left: p * el.clientWidth, behavior: 'smooth' });
  };

  const globe = hasWhere && (
    <Suspense fallback={<div className="globe globe-loading" />}>
      <Globe place={card.where!} active={active && (wide || page === pages - 1)} />
    </Suspense>
  );

  return (
    <article
      data-card={card.id}
      data-sober={card.sober || undefined}
      className={`card card-${card.type} ${wide ? 'is-wide' : ''} ${game.golden ? 'is-golden' : ''}`}
      onPointerUp={dbl.onPointerUp}
    >
      <div className="texture" aria-hidden="true" />
      {game.golden && <div className="gold-sheen" aria-hidden="true" />}
      <header className="card-top">
        <span className="kicker">
          {game.onThisDay && card.onDay && <span className="chip chip-day">{t.onThisDay(card.onDay.slice(0, 4))}</span>}
          {game.repeat && <span className="chip chip-repeat">{t.secondChance}</span>}
          {game.golden && <span className="chip chip-gold">{t.golden}</span>}
          {card.kicker}
        </span>
        <span className="top-right">
          <LangSwitch />
          <SettingsButton />
          {wide && (
            <span className="counter">
              {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
            </span>
          )}
          <Hud />
        </span>
      </header>

      {wide ? (
        <div className="spread">
          <section className="page page-main" data-shown>{children}</section>
          {(more.length > 0 || hasWhere) && (
            <aside className="side">
              {globe}
              {more.map((m, i) => (
                <section key={i} className="side-block" data-shown>
                  <MorePage m={m} n={i + 2} />
                </section>
              ))}
            </aside>
          )}
        </div>
      ) : (
        <div className="pager" ref={pager} onScroll={pages > 1 ? onScroll : undefined}>
          <section className="page page-main" data-shown={page === 0 || undefined}>
            {children}
          </section>
          {more.map((m, i) => (
            <section key={i} className="page page-more" data-shown={page === i + 1 || undefined}>
              <MorePage m={m} n={i + 2} fill={!m.facts} />
            </section>
          ))}
          {hasWhere && (
            <section className="page page-more page-where" data-shown={page === pages - 1 || undefined}>
              <p className="more-label">
                <span className="more-num">{String(pages).padStart(2, '0')}</span> {t.where}
              </p>
              {page >= pages - 2 && globe}
            </section>
          )}
        </div>
      )}

      <footer className="card-foot">
        <CardActions card={card} />
        <button
          className="source"
          data-open={srcOpen || undefined}
          aria-expanded={srcOpen}
          onClick={() => setSrcOpen((o) => !o)}
        >
          <span className="source-text">{t.source}: {card.source}</span>
        </button>
        {srcOpen && (
          <p className="source-full" onClick={() => setSrcOpen(false)}>
            {t.source}: {card.source}
          </p>
        )}
        {!wide && pages > 1 && (
          <div className="pager-nav">
            <div className="dots" aria-hidden="true">
              {Array.from({ length: pages }, (_, i) => (
                <span key={i} className="dot" data-on={i === page || undefined} />
              ))}
            </div>
            {page < pages - 1 ? (
              <button className="more-btn" onClick={() => goTo(page + 1)} aria-label={t.moreAria}>
                {page === pages - 2 && hasWhere ? t.where : t.more} <Arrow />
              </button>
            ) : (
              <button className="more-btn" onClick={() => goTo(0)} aria-label={t.backAria}>
                <Arrow dir="left" /> {t.back}
              </button>
            )}
          </div>
        )}
      </footer>
      {index === 0 && page === 0 && !wide && <p className="hint" aria-hidden="true">{t.hintPhone}</p>}
      {index === 0 && wide && <p className="hint" aria-hidden="true">{t.hintWide}</p>}
      {dbl.layer}
    </article>
  );
}

import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { GYM, REVIEWS, type Review } from '../data/gymData';
import { ArrowUpRight, Pause, Play, Quote, Star } from './Icons';
import { Stars } from './Stars';

/** Choreography timings — mirrored in `styles/reviews.css` via --rev-card-ms. */
const CARD_MS = 3900;
const IDLE_MS = 2400;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/* Sparks that fly out on the "boom" (angle 0deg = straight up). */
const SPARKS: Array<{ a: number; d: number; dl: number; s: number; c: string }> = [
  { a: -170, d: 150, dl: 10, s: 4, c: '#ffb938' },
  { a: -145, d: 200, dl: 30, s: 6, c: '#ffe7bd' },
  { a: -120, d: 130, dl: 0, s: 3, c: '#f5a623' },
  { a: -95, d: 190, dl: 40, s: 5, c: '#ffb938' },
  { a: -70, d: 150, dl: 15, s: 4, c: '#ffe7bd' },
  { a: -45, d: 210, dl: 25, s: 6, c: '#f5a623' },
  { a: -20, d: 140, dl: 5, s: 3, c: '#ffb938' },
  { a: 5, d: 180, dl: 35, s: 5, c: '#ffe7bd' },
  { a: 30, d: 150, dl: 20, s: 4, c: '#f5a623' },
  { a: 55, d: 200, dl: 45, s: 5, c: '#ffb938' },
  { a: 80, d: 135, dl: 10, s: 3, c: '#ffe7bd' },
  { a: 110, d: 170, dl: 30, s: 4, c: '#f5a623' },
  { a: 140, d: 160, dl: 15, s: 4, c: '#ffb938' },
  { a: 170, d: 200, dl: 40, s: 5, c: '#ffe7bd' },
  { a: -155, d: 110, dl: 50, s: 3, c: '#f5a623' },
  { a: 25, d: 110, dl: 55, s: 3, c: '#ffb938' },
];

/* Motes that drift up as the card evaporates. */
const DUST: Array<{ x: number; y: number; dx: number; dy: number; s: number; dl: number; c: string }> = [
  { x: 18, y: 52, dx: -22, dy: 130, s: 4, dl: 0, c: 'rgba(255,185,56,.9)' },
  { x: 27, y: 40, dx: -10, dy: 155, s: 3, dl: 110, c: 'rgba(255,231,189,.85)' },
  { x: 34, y: 64, dx: -26, dy: 115, s: 5, dl: 50, c: 'rgba(245,166,35,.75)' },
  { x: 41, y: 46, dx: -6, dy: 165, s: 3, dl: 150, c: 'rgba(255,255,255,.7)' },
  { x: 47, y: 58, dx: -14, dy: 140, s: 4, dl: 30, c: 'rgba(255,185,56,.9)' },
  { x: 52, y: 38, dx: 4, dy: 175, s: 3, dl: 120, c: 'rgba(255,231,189,.8)' },
  { x: 57, y: 62, dx: 12, dy: 125, s: 5, dl: 70, c: 'rgba(245,166,35,.8)' },
  { x: 63, y: 47, dx: 16, dy: 160, s: 3, dl: 165, c: 'rgba(255,255,255,.65)' },
  { x: 70, y: 56, dx: 22, dy: 135, s: 4, dl: 15, c: 'rgba(255,185,56,.9)' },
  { x: 78, y: 42, dx: 28, dy: 150, s: 3, dl: 100, c: 'rgba(255,231,189,.8)' },
  { x: 31, y: 72, dx: -20, dy: 100, s: 3, dl: 180, c: 'rgba(255,185,56,.7)' },
  { x: 68, y: 70, dx: 18, dy: 105, s: 4, dl: 135, c: 'rgba(245,166,35,.75)' },
  { x: 24, y: 60, dx: -30, dy: 140, s: 2, dl: 80, c: 'rgba(255,255,255,.6)' },
  { x: 75, y: 36, dx: 24, dy: 170, s: 2, dl: 40, c: 'rgba(255,185,56,.85)' },
  { x: 44, y: 70, dx: -4, dy: 120, s: 2, dl: 170, c: 'rgba(255,231,189,.75)' },
  { x: 59, y: 50, dx: 8, dy: 180, s: 3, dl: 20, c: 'rgba(255,185,56,.85)' },
  { x: 38, y: 34, dx: -12, dy: 185, s: 2, dl: 115, c: 'rgba(255,231,189,.7)' },
  { x: 84, y: 58, dx: 26, dy: 110, s: 3, dl: 60, c: 'rgba(245,166,35,.8)' },
];

function StarsRow({ value }: { value: number }) {
  return (
    <div className="rev-stars" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`rev-star ${i < value ? 'on' : ''}`}
          style={{ '--i': i } as CSSProperties}
          aria-hidden="true"
        >
          <Star />
        </span>
      ))}
    </div>
  );
}

function ReviewBody({ r }: { r: Review }) {
  return (
    <>
      <StarsRow value={r.stars} />
      {r.text ? (
        <blockquote className="rev-quote">
          <Quote className="rev-qmark" />
          <p>{r.text}</p>
        </blockquote>
      ) : (
        <div className="rev-quote rev-quote-note">
          <p>
            Rated <b>{r.stars.toFixed(1)}</b> on Google
          </p>
        </div>
      )}
      <footer className="rev-person">
        <span className="rev-ava" aria-hidden="true">
          {initials(r.name)}
        </span>
        <span className="rev-who">
          <b>{r.name}</b>
          <span>{r.meta}</span>
        </span>
      </footer>
    </>
  );
}

export function Reviews() {
  const reduced = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(-1);
  const [playing, setPlaying] = useState(true);
  const [cycle, setCycle] = useState(0);

  // Only run the show while the stage is on screen.
  useEffect(() => {
    const el = stageRef.current;
    if (reduced || !el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
          } else {
            setInView(false);
            setActive(-1);
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  // Boom, hold, evaporate, next… then rest on the rating and loop.
  useEffect(() => {
    if (reduced || !inView || !playing) return;
    let timer: number;
    if (active === -1) {
      timer = window.setTimeout(() => setActive(0), IDLE_MS);
    } else if (active < REVIEWS.length - 1) {
      timer = window.setTimeout(() => setActive(active + 1), CARD_MS);
    } else {
      timer = window.setTimeout(() => setActive(-1), CARD_MS);
    }
    return () => window.clearTimeout(timer);
  }, [reduced, inView, playing, active]);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    // Resume by replaying the current review from its boom, so nothing sits half-faded.
    if (active >= 0) setCycle((c) => c + 1);
    setPlaying(true);
  };

  const head = (
    <div className="sec-head">
      <div data-reveal>
        <p className="eyebrow">
          <i>
            <Star width={11} height={11} />
          </i>
          Google reviews
        </p>
        <h2 className="d h2" id="reviews-title">
          Word from
          <br />
          the floor
        </h2>
      </div>
      <div className="rev-aside" data-reveal style={{ '--d': '120ms' } as CSSProperties}>
        <p className="sub">
          Real reviews from the gym&rsquo;s Google listing &mdash; three of the six, shown one at a time.
        </p>
        <a className="rev-link" href={GYM.googleUrl} target="_blank" rel="noopener">
          <span className="rev-link-score">
            <b>{GYM.rating}</b>
            <Stars value={parseFloat(GYM.rating)} />
          </span>
          <span className="rev-link-text">
            Read all {GYM.reviews} reviews on Google <ArrowUpRight width={15} height={15} />
          </span>
        </a>
      </div>
    </div>
  );

  if (reduced) {
    return (
      <section className="sec reviews" id="reviews" aria-labelledby="reviews-title">
        <div className="w">
          {head}
          <div className="rev-static">
            {REVIEWS.map((r) => (
              <article key={r.name} className="rev-card rev-card-static">
                <ReviewBody r={r} />
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const r = active >= 0 ? REVIEWS[active] : null;

  return (
    <section className="sec reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="w">
        {head}

        <ul className="sr-only">
          {REVIEWS.map((rv) => (
            <li key={rv.name}>
              {rv.name} rated {rv.stars} out of 5 stars on Google.{' '}
              {rv.text ? `“${rv.text}”` : 'Rating only, no written note.'}
            </li>
          ))}
        </ul>

        <div className="rev-stage-wrap" data-reveal>
          <div
            ref={stageRef}
            className={`rev-stage${inView ? '' : ' is-dormant'}${playing ? '' : ' is-paused'}`}
            style={{ '--rev-card-ms': `${CARD_MS}ms` } as CSSProperties}
          >
          <span className="rev-halo" aria-hidden="true" />
          <span className="rev-halo rev-halo-2" aria-hidden="true" />
          <span className="rev-ghost" aria-hidden="true">
            4.2
          </span>

          <div className={`rev-idle${active === -1 ? ' is-on' : ''}`} aria-hidden="true">
            <span className="rev-idle-ring">
              <Star />
            </span>
            <b>Google reviews</b>
            <span>
              {GYM.rating} · {GYM.reviews} reviews on the listing
            </span>
          </div>

          {r && active >= 0 && (
            <Fragment key={`${cycle}-${active}`}>
              <span className="rev-flash" aria-hidden="true" />
              <span className="rev-wave" aria-hidden="true" />
              <span className="rev-wave w2" aria-hidden="true" />
              <div className="rev-fx" aria-hidden="true">
                {SPARKS.map((s, i) => (
                  <i
                    key={`s${i}`}
                    className="rev-spark"
                    style={
                      {
                        '--a': `${s.a}deg`,
                        '--d': `${s.d}px`,
                        '--dl': `${s.dl}ms`,
                        '--s': `${s.s}px`,
                        '--c': s.c,
                      } as CSSProperties
                    }
                  />
                ))}
                {DUST.map((d, i) => (
                  <i
                    key={`d${i}`}
                    className="rev-dust"
                    style={
                      {
                        '--x': `${d.x}%`,
                        '--y': `${d.y}%`,
                        '--dx': `${d.dx}px`,
                        '--dy': `${d.dy}px`,
                        '--s': `${d.s}px`,
                        '--dl': `${d.dl}ms`,
                        '--c': d.c,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
              <article
                className="rev-card"
                aria-hidden="true"
                style={{ '--tilt': active % 2 === 0 ? '-2.3deg' : '2.3deg' } as CSSProperties}
              >
                <ReviewBody r={r} />
              </article>
            </Fragment>
          )}

          <div className="rev-hud">
            <div className="rev-pips" aria-hidden="true">
              {REVIEWS.map((rv, i) => (
                <span key={rv.name} className={`rev-pip${active === i ? ' on' : i < active ? ' done' : ''}`}>
                  {active === i && <i key={`${cycle}-${i}`} />}
                </span>
              ))}
            </div>
            <div className="rev-hud-right">
              <span className="rev-count" aria-hidden="true">
                {active >= 0 ? (
                  <>
                    <b>0{active + 1}</b> / 0{REVIEWS.length}
                  </>
                ) : (
                  <>
                    <b>★ {GYM.rating}</b> · Google
                  </>
                )}
              </span>
              <button
                type="button"
                className="rev-toggle"
                onClick={togglePlay}
                aria-label={playing ? 'Pause review animation' : 'Play review animation'}
                aria-pressed={!playing}
              >
                {playing ? <Pause /> : <Play />}
              </button>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

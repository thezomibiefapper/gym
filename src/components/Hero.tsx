import type { CSSProperties } from 'react';
import { GYM, img } from '../data/gymData';
import { statusText } from '../lib/hours';
import { useNow } from '../hooks/useNow';
import { CountUp } from './CountUp';
import { ArrowRight, Phone } from './Icons';

export function Hero() {
  const now = useNow();
  const st = statusText(now.day, now.min);

  return (
    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />

      <div className="w hero-inner">
        <div className="hero-copy">
          <div className={`status ${st.open ? 'open' : ''}`} aria-live="polite">
            <span className="dot" aria-hidden="true" />
            <b>{st.label}</b>
            <span className="status-sep" aria-hidden="true">
              /
            </span>
            <span>{st.detail}</span>
          </div>

          <p className="hero-kicker">
            <span>Unisex gym</span>
            <i aria-hidden="true" />
            Sector 48, Faridabad
          </p>

          <h1 className="hero-title d">
            <span className="line">
              <span style={{ '--d': '120ms' } as CSSProperties}>Train with</span>
            </span>
            <span className="line">
              <span className="amber" style={{ '--d': '240ms' } as CSSProperties}>
                the pack.
              </span>
            </span>
          </h1>

          <p className="lead">
            Strength, CrossFit, cardio, Zumba and yoga — coached on the floor in Sector 48. Walk in, say what you want
            from training, and we&rsquo;ll point you to the right place to start.
          </p>

          <div className="cta">
            <a className="btn" href="#visit" data-magnetic>
              Book a visit <ArrowRight />
            </a>
            <a className="btn ghost" href={`tel:+${GYM.phoneDigits}`} data-magnetic>
              <Phone /> {GYM.phoneDisplay}
            </a>
          </div>

          <div className="hero-meta">
            <div className="meta-item">
              <b>
                <CountUp to={4.2} decimals={1} />
              </b>
              <span>
                Google rating · {GYM.reviews} reviews
              </span>
            </div>
            <div className="meta-item">
              <b>5</b>
              <span>disciplines, one floor</span>
            </div>
            <div className="meta-item">
              <b>
                17<small>hrs</small>
              </b>
              <span>open Monday to Saturday</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="emblem">
            <svg className="emblem-text" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="ring-path" d="M100,100 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0" />
              </defs>
              <text>
                <textPath href="#ring-path" startOffset="0" textLength="572" lengthAdjust="spacing">
                  WOLF FITNESS STATION • UNISEX GYM • SECTOR 48, FARIDABAD •
                </textPath>
              </text>
            </svg>
            <span className="emblem-orbit" aria-hidden="true" />
            <span className="emblem-orbit orbit-2" aria-hidden="true" />
            <div className="emblem-disc">
              <img
                src={img('image_cda3f1ba.png')}
                alt="Wolf Fitness Station logo — a snarling grey wolf inside an amber ring"
              />
            </div>
            <div className="emblem-chip chip-rating">
              <b>4.2</b>
              <span>★ Google</span>
            </div>
            <div className={`emblem-chip chip-open ${st.open ? 'open' : ''}`}>
              <span className="dot" aria-hidden="true" />
              {st.open ? 'Open now' : 'See hours'}
            </div>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#facts" aria-label="Scroll to gym details">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}

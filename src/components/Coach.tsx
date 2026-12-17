import type { CSSProperties } from 'react';
import { GYM, img } from '../data/gymData';
import { CountUp } from './CountUp';
import { Stars } from './Stars';
import { ArrowUpRight } from './Icons';

export function Coach() {
  return (
    <section className="sec coach" id="coach">
      <div className="w coach-grid">
        <div className="coach-media" data-reveal="left">
          <div className="coach-frame">
            <img
              src={img('image_ffd8b5eb.png')}
              alt={`${GYM.coach} on the gym floor`}
              data-parallax="0.05"
              style={{ objectPosition: 'center top' }}
            />
          </div>
          <span className="coach-tag">Founder · Coach</span>
        </div>

        <div className="coach-copy">
          <p className="eyebrow eyebrow-dark" data-reveal>
            <i>03</i> The coach
          </p>
          <h2 className="d h2" data-reveal style={{ '--d': '80ms' } as CSSProperties}>
            Coached by
            <br />
            Ammy Dhillon
          </h2>
          <p data-reveal style={{ '--d': '160ms' } as CSSProperties}>
            {GYM.coach} founded Wolf Fitness Station and still coaches on the floor. Not sure where to begin? Tell him
            what you want to work on and he&rsquo;ll help you find a starting point. Ask about membership plans and
            current fees when you visit, or send a message.
          </p>

          <div className="rate-card" data-reveal style={{ '--d': '240ms' } as CSSProperties}>
            <div className="rate-score">
              <b>
                <CountUp to={parseFloat(GYM.rating)} decimals={1} />
              </b>
              <Stars value={parseFloat(GYM.rating)} />
            </div>
            <div className="rate-meta">
              <span>Rated on Google</span>
              <a href={GYM.googleUrl} target="_blank" rel="noopener">
                Read {GYM.reviews} reviews <ArrowUpRight width={15} height={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="coach-watermark d" aria-hidden="true">
        Wolf
      </div>
    </section>
  );
}

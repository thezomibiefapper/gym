import { useState, type CSSProperties } from 'react';
import { DISCIPLINES } from '../data/gymData';
import { Check } from './Icons';

export function Training() {
  const [openId, setOpenId] = useState('strength');

  return (
    <section className="sec" id="train">
      <div className="w">
        <div className="sec-head">
          <div data-reveal>
            <p className="eyebrow">
              <i>01</i> Training
            </p>
            <h2 className="d h2">
              Ways to
              <br />
              train
            </h2>
          </div>
          <p className="sub" data-reveal style={{ '--d': '120ms' } as CSSProperties}>
            Pick one or mix them. Not sure where to start? Tell the coaches what you want to work on when you visit.
          </p>
        </div>

        <div className="acc">
          {DISCIPLINES.map((d, i) => {
            const open = openId === d.id;
            return (
              <div
                key={d.id}
                className="acc-item"
                data-open={open || undefined}
                data-reveal
                style={{ '--d': `${i * 70}ms` } as CSSProperties}
              >
                <button
                  type="button"
                  className="acc-btn"
                  aria-expanded={open}
                  aria-controls={`panel-${d.id}`}
                  id={`acc-${d.id}`}
                  onClick={() => setOpenId(open ? '' : d.id)}
                >
                  <span className="acc-num">0{i + 1}</span>
                  <span className="acc-name">{d.name}</span>
                  <span className="acc-tag">{d.tag}</span>
                  <span className="acc-plus" aria-hidden="true" />
                </button>
                <div className="acc-panel" id={`panel-${d.id}`} role="region" aria-labelledby={`acc-${d.id}`}>
                  <div>
                    <div className="acc-body">
                      <p>{d.text}</p>
                      <ul className="acc-points">
                        {d.points.map((pt) => (
                          <li key={pt}>
                            <Check /> {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

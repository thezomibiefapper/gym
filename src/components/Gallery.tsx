import { useCallback, useState, type CSSProperties } from 'react';
import { PHOTOS, img } from '../data/gymData';
import { Lightbox } from './Lightbox';
import { Zoom } from './Icons';

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i + PHOTOS.length - 1) % PHOTOS.length)),
    [],
  );
  const next = useCallback(() => setIndex((i) => (i === null ? i : (i + 1) % PHOTOS.length)), []);

  return (
    <section className="sec inside" id="inside">
      <div className="w">
        <div className="sec-head">
          <div data-reveal>
            <p className="eyebrow">
              <i>02</i> Inside
            </p>
            <h2 className="d h2">
              Take a look
              <br />
              inside
            </h2>
          </div>
          <p className="sub" data-reveal style={{ '--d': '120ms' } as CSSProperties}>
            A few real photos of the gym: the entrance, spin bikes, treadmills and the board outside. Click or tap any
            photo to see it full screen.
          </p>
        </div>

        <div className="gal">
          {PHOTOS.map((p, i) => (
            <button
              key={p.src}
              type="button"
              className="gal-card"
              onClick={() => setIndex(i)}
              data-reveal
              data-spotlight
              style={{ '--d': `${i * 90}ms` } as CSSProperties}
              aria-label={`Open photo full screen: ${p.title}`}
            >
              <span className="gal-img">
                <img loading="lazy" src={img(p.src)} alt={p.alt} style={{ objectPosition: p.pos }} />
              </span>
              <span className="gal-shade" aria-hidden="true" />
              <span className="gal-idx">0{i + 1}</span>
              <span className="gal-zoom" aria-hidden="true">
                <Zoom />
              </span>
              <span className="gal-cap">
                <b>{p.title}</b>
                <small>{p.note}</small>
              </span>
            </button>
          ))}
        </div>

        <p className="gal-hint" data-reveal>
          <Zoom width={15} height={15} /> Click or tap any photo to open it full screen
        </p>
      </div>

      <Lightbox index={index} onClose={close} onPrev={prev} onNext={next} />
    </section>
  );
}

import { GYM, WA_DEFAULT, img } from '../data/gymData';
import { Phone, WhatsApp } from './Icons';

export function Band() {
  return (
    <section className="band" aria-label="Visit Wolf Fitness Station">
      <img className="band-wolf" src={img('image_cda3f1ba.png')} alt="" aria-hidden="true" />
      <div className="w band-inner">
        <p className="band-kicker">Still thinking it over?</p>
        <h2 className="d">
          Come see
          <br />
          the place
          <br />
          <span>in person.</span>
        </h2>
        <div className="band-actions">
          <a className="btn btn-dark" href={WA_DEFAULT} target="_blank" rel="noopener" data-magnetic>
            <WhatsApp /> Message on WhatsApp
          </a>
          <a className="btn btn-outline-dark" href={`tel:+${GYM.phoneDigits}`} data-magnetic>
            <Phone /> {GYM.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

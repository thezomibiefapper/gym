import { GYM, WA_DEFAULT, img } from '../data/gymData';
import { Phone, WhatsApp } from './Icons';

export function Band() {
  return (
    <section className="band" aria-label="Visit Wolf Fitness Station">
      <img className="band-wolf" src={img('image_cda3f1ba.png')} alt="" aria-hidden="true" />
      <div className="w band-inner">
        <p className="band-kicker">Your first step is the door</p>
        <h2 className="d">
          Walk in.
          <br />
          Say hi.
          <br />
          <span>Train.</span>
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

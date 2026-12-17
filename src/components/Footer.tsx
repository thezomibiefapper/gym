import { GYM, WA_DEFAULT, img } from '../data/gymData';
import { ArrowUpRight } from './Icons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="w">
        <div className="foot-top">
          <div className="foot-brand">
            <a className="brand" href="#top" aria-label="Wolf Fitness Station, back to top">
              <span className="brand-mark">
                <img src={img('image_cda3f1ba.png')} alt="" />
              </span>
              <span className="brand-text">
                <b>Wolf Fitness Station</b>
                <small>Patel Chowk, Faridabad</small>
              </span>
            </a>
            <p>
              Unisex gym at Patel Chowk, Faridabad, with strength, CrossFit, cardio, Zumba and yoga under one roof.
            </p>
          </div>

          <div className="foot-col">
            <span className="mono-label">Explore</span>
            <a href="#train">Training</a>
            <a href="#inside">Inside the gym</a>
            <a href="#coach">The coach</a>
            <a href="#visit">Visit &amp; hours</a>
          </div>

          <div className="foot-col">
            <span className="mono-label">Reach us</span>
            <a href={`tel:+${GYM.phoneDigits}`}>{GYM.phoneDisplay}</a>
            <a href={WA_DEFAULT} target="_blank" rel="noopener">
              WhatsApp
            </a>
            <a href={GYM.mapsUrl} target="_blank" rel="noopener">
              Google Maps <ArrowUpRight width={13} height={13} />
            </a>
            <a href={GYM.googleUrl} target="_blank" rel="noopener">
              Google reviews <ArrowUpRight width={13} height={13} />
            </a>
          </div>
        </div>

        <div className="foot-mark d" aria-hidden="true">
          Wolf Fitness
        </div>

        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Wolf Fitness Station · Patel Chowk, Faridabad</span>
          <span>Mon to Sat 5:30 AM to 12 PM, 4 PM to 10 PM · Sun closed</span>
        </div>
      </div>
    </footer>
  );
}

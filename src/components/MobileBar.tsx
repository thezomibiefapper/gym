import { GYM, WA_DEFAULT } from '../data/gymData';
import { MapPin, Phone, WhatsApp } from './Icons';

export function MobileBar() {
  return (
    <nav className="bar" aria-label="Quick contact">
      <a href={`tel:+${GYM.phoneDigits}`}>
        <Phone />
        <span>Call</span>
      </a>
      <a href={WA_DEFAULT} target="_blank" rel="noopener">
        <WhatsApp />
        <span>WhatsApp</span>
      </a>
      <a href={GYM.mapsUrl} target="_blank" rel="noopener">
        <MapPin />
        <span>Directions</span>
      </a>
    </nav>
  );
}

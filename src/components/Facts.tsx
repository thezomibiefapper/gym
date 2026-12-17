import type { CSSProperties, ReactNode } from 'react';
import { GYM } from '../data/gymData';
import { Clock, MapPin, Phone } from './Icons';

type Fact = { icon: ReactNode; label: string; body: ReactNode };

const FACTS: Fact[] = [
  {
    icon: <MapPin />,
    label: 'Where',
    body: (
      <a href={GYM.mapsUrl} target="_blank" rel="noopener">
        Pocket B, SGM Nagar, Sector 48, Faridabad
      </a>
    ),
  },
  {
    icon: <Clock />,
    label: 'Monday to Saturday',
    body: <>5:30 AM to 10:30 PM</>,
  },
  {
    icon: <Clock />,
    label: 'Sunday',
    body: <>7:30 AM to 12:00 PM</>,
  },
  {
    icon: <Phone />,
    label: 'Call or WhatsApp',
    body: (
      <a href={`tel:+${GYM.phoneDigits}`}>{GYM.phoneDisplay}</a>
    ),
  },
];

export function Facts() {
  return (
    <section className="facts" id="facts" aria-label="Gym details">
      <div className="w facts-grid">
        {FACTS.map((f, i) => (
          <div key={f.label} className="fact" data-reveal style={{ '--d': `${i * 80}ms` } as CSSProperties}>
            <span className="fact-icon" aria-hidden="true">
              {f.icon}
            </span>
            <span className="fact-label">{f.label}</span>
            <span className="fact-body">{f.body}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

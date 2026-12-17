import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { GYM, HOURS, WA_DEFAULT, fmt, wa } from '../data/gymData';
import { useNow } from '../hooks/useNow';
import { ArrowUpRight, ChevronDown, MapPin, Phone, WhatsApp } from './Icons';

const GOALS = ['Build strength', 'Lose fat', 'Try a group class', 'Personal training', 'Just looking around'];
const TIMES = ['Morning', 'Afternoon', 'Evening'];

export function Visit() {
  const now = useNow();
  const [form, setForm] = useState({ name: '', goal: GOALS[0], time: TIMES[0] });
  const [sent, setSent] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const message = `Hi Wolf Fitness Station, I'm ${form.name.trim()}. I'm interested in: ${form.goal}. Best time to visit: ${form.time}.`;
  const waLink = wa(message);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.open(waLink, '_blank', 'noopener,noreferrer');
    setSent(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSent(false), 7000);
  };

  return (
    <section className="sec visit" id="visit">
      <div className="w">
        <div className="sec-head">
          <div data-reveal>
            <p className="eyebrow">
              <i>04</i> Visit
            </p>
            <h2 className="d h2">
              Come and
              <br />
              see it
            </h2>
          </div>
          <p className="sub" data-reveal style={{ '--d': '120ms' } as CSSProperties}>
            Walk in during opening hours for a look around, or send a message and we&rsquo;ll pick it up on WhatsApp.
            It&rsquo;s <b className="live-time">{fmt(now.min)}</b> in Faridabad right now.
          </p>
        </div>

        <div className="visit-grid">
          <div className="visit-left" data-reveal>
            <div className="hours-head">
              <span className="mono-label">Opening hours</span>
              <span className="tz">IST · Asia/Kolkata</span>
            </div>
            <div className="hours">
              {HOURS.map((h) => {
                const today = h.d === now.day;
                const openNow = today && now.min >= h.open && now.min < h.close;
                return (
                  <div key={h.d} className={`hour-row ${today ? 'today' : ''}`}>
                    <span className="hour-day">
                      {h.day}
                      {today && <em>Today</em>}
                      {openNow && <i className="live-dot" aria-label="Open now" />}
                    </span>
                    <span className="hour-time">
                      {fmt(h.open)} <i>–</i> {fmt(h.close)}
                    </span>
                  </div>
                );
              })}
            </div>

            <form className="form-card" onSubmit={submit}>
              <div className="form-head">
                <h3 className="d">Ask about membership</h3>
                <p>Tell us a little and we&rsquo;ll open WhatsApp with your message ready to send.</p>
              </div>

              <label className="field">
                <span>Your name</span>
                <input
                  required
                  autoComplete="name"
                  placeholder="e.g. Arjun"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <div className="form-row">
                <label className="field">
                  <span>Your goal</span>
                  <span className="select-wrap">
                    <select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })}>
                      {GOALS.map((g) => (
                        <option key={g}>{g}</option>
                      ))}
                    </select>
                    <ChevronDown width={16} height={16} />
                  </span>
                </label>
                <label className="field">
                  <span>Best time to visit</span>
                  <span className="select-wrap">
                    <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}>
                      {TIMES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown width={16} height={16} />
                  </span>
                </label>
              </div>

              <button className="btn btn-wide" type="submit" data-magnetic>
                <WhatsApp /> {sent ? 'Opening WhatsApp…' : 'Send on WhatsApp'}
              </button>

              <p className={`form-note ${sent ? 'ok' : ''}`} aria-live="polite">
                {sent ? (
                  <>
                    WhatsApp should have opened in a new tab. If it didn&rsquo;t,{' '}
                    <a href={waLink} target="_blank" rel="noopener noreferrer">
                      tap here
                    </a>{' '}
                    or message {GYM.phoneDisplay}.
                  </>
                ) : (
                  'Nothing is stored on this site — WhatsApp just opens with your details filled in.'
                )}
              </p>
            </form>
          </div>

          <div className="visit-right" data-reveal style={{ '--d': '140ms' } as CSSProperties}>
            <div className="map-card">
              <iframe
                title="Map to Wolf Fitness Station"
                loading="lazy"
                src={GYM.mapsEmbed}
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-chip">
                <MapPin />
                <span>{GYM.address}</span>
              </div>
              <a className="btn btn-sm map-open" href={GYM.mapsUrl} target="_blank" rel="noopener" data-magnetic>
                Open in Google Maps <ArrowUpRight width={16} height={16} />
              </a>
            </div>

            <div className="visit-actions">
              <a className="btn ghost" href={`tel:+${GYM.phoneDigits}`} data-magnetic>
                <Phone /> Call the gym
              </a>
              <a className="btn ghost" href={WA_DEFAULT} target="_blank" rel="noopener" data-magnetic>
                <WhatsApp /> WhatsApp us
              </a>
            </div>
            <p className="visit-note">Unisex gym · Pocket B, SGM Nagar, Sector 48, Faridabad, Haryana 121001</p>
          </div>
        </div>
      </div>
    </section>
  );
}

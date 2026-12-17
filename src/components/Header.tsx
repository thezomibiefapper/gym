import { useEffect, useRef, useState } from 'react';
import { GYM, WA_DEFAULT, img } from '../data/gymData';
import { ArrowUpRight, Phone, WhatsApp } from './Icons';

const NAV = [
  { id: 'train', label: 'Training', n: '01' },
  { id: 'inside', label: 'Inside', n: '02' },
  { id: 'coach', label: 'Coach', n: '03' },
  { id: 'visit', label: 'Visit', n: '04' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const lastY = useRef(0);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Scrolled / hide-on-scroll-down header
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setScrolled(y > 24);
        if (!open) setHidden(y > 560 && y > lastY.current + 4);
        lastY.current = y;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [open]);

  // Highlight the nav link for the section in view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll + close on Escape
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        id="site-header"
        className={`hd ${scrolled ? 'is-stuck' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'menu-open' : ''}`}
      >
        <div className="w nav">
          <a className="brand" href="#top" aria-label="Wolf Fitness Station — home" onClick={closeMenu}>
            <span className="brand-mark">
              <img src={img('image_cda3f1ba.png')} alt="" />
            </span>
            <span className="brand-text">
              <b>Wolf Fitness</b>
              <small>Station · Sector 48</small>
            </span>
          </a>

          <nav className="links" aria-label="Primary">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
                {n.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="btn btn-sm nav-cta" href="#visit" data-magnetic>
              Book a visit <ArrowUpRight width={16} height={16} />
            </a>
            <button
              ref={menuBtn}
              type="button"
              className={`menu-btn ${open ? 'on' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mmenu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="mmenu-bg" aria-hidden="true" />
        <nav className="mmenu-inner" aria-label="Mobile">
          <p className="mmenu-label">Menu</p>
          <ul className="mmenu-list">
            {NAV.map((n, i) => (
              <li key={n.id} style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}>
                <a href={`#${n.id}`} onClick={closeMenu} tabIndex={open ? 0 : -1}>
                  <span className="mmenu-num">{n.n}</span>
                  {n.label}
                  <ArrowUpRight width={26} height={26} />
                </a>
              </li>
            ))}
          </ul>
          <div className="mmenu-foot">
            <a className="btn" href={`tel:+${GYM.phoneDigits}`} tabIndex={open ? 0 : -1} onClick={closeMenu}>
              <Phone /> {GYM.phoneDisplay}
            </a>
            <a
              className="btn ghost"
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener"
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
            >
              <WhatsApp /> WhatsApp
            </a>
          </div>
          <p className="mmenu-note">Mon–Sat 5:30 AM – 10:30 PM · Sun 7:30 AM – 12 PM</p>
        </nav>
      </div>
    </>
  );
}

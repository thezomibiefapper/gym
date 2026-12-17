import { useCallback, useEffect, useRef, useState } from 'react';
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
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Glass state and the neon ribbon that drifts left as the page scrolls
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.max(0, window.scrollY);
        setScrolled(y > 16);
        if (reduceMotion) return;
        const vw = window.innerWidth || 1;
        const offset = (y * 0.62) % vw;
        headerRef.current?.style.setProperty('--ribbon-x', `${(-offset).toFixed(1)}px`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Highlight the nav link for the section crossing the middle of the viewport
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        setActive((prev) => {
          const entering = entries.find((entry) => entry.isIntersecting);
          if (entering) return entering.target.id;
          return entries.some((entry) => entry.target.id === prev && !entry.isIntersecting) ? '' : prev;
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

  // Measure the active link so the pill can slide between items
  const measureNav = useCallback(() => {
    const wrap = linksRef.current;
    if (!wrap) return;
    const link = active ? wrap.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`) : null;
    if (!link) {
      wrap.dataset.active = 'false';
      wrap.style.setProperty('--ind-w', '0px');
      return;
    }
    wrap.dataset.active = 'true';
    wrap.style.setProperty('--ind-x', `${link.offsetLeft}px`);
    wrap.style.setProperty('--ind-w', `${link.offsetWidth}px`);
  }, [active]);

  useEffect(() => {
    measureNav();
    window.addEventListener('resize', measureNav);
    document.fonts?.ready.then(measureNav).catch(() => {});
    return () => window.removeEventListener('resize', measureNav);
  }, [measureNav]);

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
        ref={headerRef}
        id="site-header"
        className={`hd ${scrolled ? 'is-stuck' : ''} ${open ? 'menu-open' : ''}`}
      >
        <div className="w nav">
          <a className="brand" href="#top" aria-label="Wolf Fitness Station, home" onClick={closeMenu}>
            <span className="brand-mark">
              <img src={img('image_cda3f1ba.png')} alt="" />
            </span>
            <span className="brand-text">
              <b>Wolf Fitness Station</b>
              <small>Patel Chowk, Faridabad</small>
            </span>
          </a>

          <nav className="links" ref={linksRef} aria-label="Primary">
            <span className="nav-indicator" aria-hidden="true" />
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={active === n.id ? 'active' : ''}
                aria-current={active === n.id ? 'location' : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="nav-call" href={`tel:+${GYM.phoneDigits}`}>
              <Phone width={15} height={15} />
              <span>{GYM.phoneDisplay}</span>
            </a>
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

        <div className="hd-ribbon" aria-hidden="true">
          <span className="hd-ribbon-glow" />
          <span className="hd-ribbon-track" />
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
          <p className="mmenu-note">Mon to Sat 5:30 AM to 12 PM, 4 PM to 10 PM · Sun closed</p>
        </nav>
      </div>
    </>
  );
}

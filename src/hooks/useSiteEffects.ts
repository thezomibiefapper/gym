import { useEffect } from 'react';

/**
 * Site-wide motion engine:
 *  - scroll progress bar (#scroll-progress)
 *  - hero copy / emblem scroll parallax
 *  - pointer tilt on the hero emblem (.hero-visual)
 *  - pointer spotlight following the cursor (#cursor-glow)
 *  - magnetic buttons ([data-magnetic]) on fine pointers
 *  - pointer sheen on gallery cards ([data-spotlight])
 *  - parallax layers ([data-parallax="0.08"]) via the --parallax custom property
 * Everything no-ops gracefully under prefers-reduced-motion.
 */
export function useSiteEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches && !reduce;
    const root = document.documentElement;
    const progress = document.getElementById('scroll-progress');
    const glow = document.getElementById('cursor-glow');

    let raf = 0;
    let gRaf = 0;
    let gx = window.innerWidth / 2;
    let gy = window.innerHeight / 2;
    let tx = gx;
    let ty = gy;

    const update = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      const max = root.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      if (reduce) return;

      const heroY = Math.min(y, window.innerHeight * 1.15);
      root.style.setProperty('--hero-copy-y', `${(-heroY * 0.035).toFixed(1)}px`);
      root.style.setProperty('--hero-visual-y', `${(heroY * 0.075).toFixed(1)}px`);

      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        const speed = parseFloat(el.dataset.parallax || '0.08');
        const offset = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
        el.style.setProperty('--parallax', `${offset.toFixed(2)}px`);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    // Pointer spotlight
    const onPointer = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (glow && glow.dataset.on !== '1') {
        glow.dataset.on = '1';
        glow.style.opacity = '1';
      }
    };
    if (glow && fine) {
      const loop = () => {
        gx += (tx - gx) * 0.085;
        gy += (ty - gy) * 0.085;
        glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
        gRaf = requestAnimationFrame(loop);
      };
      gRaf = requestAnimationFrame(loop);
      window.addEventListener('pointermove', onPointer, { passive: true });
    }

    // Magnetic buttons
    const reset = (el: HTMLElement) => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    };
    const onMagMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-magnetic]');
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
      target.style.setProperty('--my', `${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
    };
    const onMagOut = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-magnetic]');
      if (target && !target.contains(e.relatedTarget as Node | null)) reset(target);
    };
    const onSpotMove = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-spotlight]') : null;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--gx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      target.style.setProperty('--gy', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    };
    // Pointer tilt for the hero emblem
    const visual = document.querySelector<HTMLElement>('.hero-visual');
    const onTiltMove = (e: PointerEvent) => {
      if (!visual) return;
      const r = visual.getBoundingClientRect();
      if (!r.width) return;
      const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const d = Math.hypot(nx, ny);
      const falloff = d > 1 ? Math.max(0, 1 - (d - 1) / 0.7) : 1;
      visual.style.setProperty('--tilt-y', `${(nx * 5 * falloff).toFixed(2)}deg`);
      visual.style.setProperty('--tilt-x', `${(-ny * 4 * falloff).toFixed(2)}deg`);
    };
    if (fine && visual) {
      window.addEventListener('pointermove', onTiltMove, { passive: true });
    }

    if (fine) {
      document.addEventListener('pointermove', onMagMove, { passive: true });
      document.addEventListener('pointerout', onMagOut, { passive: true });
      document.addEventListener('pointermove', onSpotMove, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointermove', onTiltMove);
      document.removeEventListener('pointermove', onMagMove);
      document.removeEventListener('pointerout', onMagOut);
      document.removeEventListener('pointermove', onSpotMove);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(gRaf);
    };
  }, []);
}

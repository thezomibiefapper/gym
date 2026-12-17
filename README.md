# Wolf Fitness Station

Website for Wolf Fitness Station, a unisex gym in Sector 48, Faridabad.

Dark, film-grain single-page site built with Vite + React + TypeScript. Includes an animated hero emblem, scroll-reveal sections, a training accordion, a live "boom → evaporate" Google review stage, a keyboard/touch photo lightbox, live open/closed status with an IST clock, and a WhatsApp enquiry form (`wa.me/918010888890`).

```
npm install
npm run dev      # http://localhost:3000
npm run build    # output in dist/
npm run lint     # type-check with tsc
```

Edit `src/data/gymData.ts` to change the phone number, hours, address, disciplines and photos.
Photos live in `public/assets/aistudio/`.

Key source files:

- `src/App.tsx` – page composition
- `src/components/` – Header, Hero, Marquee, Facts, Reviews, Training, Gallery, Lightbox, Coach, Visit, Band, Footer, MobileBar, BackToTop
- `src/hooks/` – reveal observer, site effects (scroll progress, cursor glow, magnetic buttons, parallax), live clock
- `src/lib/hours.ts` – opening-hours logic (open now / closed / next opening)
- `src/index.css`, `src/styles/` – theme, sections, visit/form, reviews animation, responsive rules
- `index.html` – meta tags, Open Graph, fonts, LocalBusiness JSON-LD

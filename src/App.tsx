import { BackToTop } from './components/BackToTop';
import { Band } from './components/Band';
import { Coach } from './components/Coach';
import { Facts } from './components/Facts';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { MobileBar } from './components/MobileBar';
import { Training } from './components/Training';
import { Visit } from './components/Visit';
import { WhatsAppFab } from './components/WhatsAppFab';
import { useReveal } from './hooks/useReveal';
import { useSiteEffects } from './hooks/useSiteEffects';

export default function App() {
  useReveal();
  useSiteEffects();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />
      <div id="cursor-glow" className="cursor-glow" aria-hidden="true" />

      <Header />

      <main id="main">
        <Hero />
        <Marquee />
        <Facts />
        <Training />
        <Gallery />
        <Coach />
        <Visit />
        <Band />
      </main>

      <Footer />
      <MobileBar />
      <BackToTop />
      <WhatsAppFab />
    </>
  );
}

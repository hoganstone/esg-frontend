import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

import ScrollProgress from './components/ScrollProgress';
import Navigation from './sections/Navigation';
import Contact from './sections/Contact';
import Hero from './sections/Hero';
import About from './sections/About';
import SDGs from './sections/SDGs';
import ESGConcept from './sections/ESGConcept';
import Services from './sections/Services';
import Stats from './sections/Stats';
import WhyChooseUs from './sections/WhyChooseUs';
import Projects from './sections/Projects';
import Testimonials from './sections/Testimonials';
import ESGData from './sections/ESGData';
import News from './sections/News';
import Reports from './sections/Reports';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Global GSAP config
    gsap.config({ nullTargetWarn: false });

    ScrollTrigger.config({ limitCallbacks: true });

    // Smooth scroll on anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = (anchor as HTMLAnchorElement).getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Batch animate all section headings with text reveal
    ScrollTrigger.batch('[data-reveal]', {
      onEnter: (els) => {
        gsap.fromTo(els,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
        );
      },
      once: true,
      start: 'top 90%',
    });

    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white dark:bg-gray-900">
      <ScrollProgress />
      <Navigation />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <About />
        <SDGs />
        <ESGConcept />
        <Services />
        <Stats />
        <WhyChooseUs />
        <Projects />
        <Testimonials />
        <ESGData />
        <News />
        <Reports />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

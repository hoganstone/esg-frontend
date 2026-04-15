import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Sections
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import SDGs from './sections/SDGs';
import ESGConcept from './sections/ESGConcept';
import Services from './sections/Services';
import Stats from './sections/Stats';
import WhyChooseUs from './sections/WhyChooseUs';
import Projects from './sections/Projects';
import Testimonials from './sections/Testimonials';
import Footer from './sections/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Configure ScrollTrigger defaults
    ScrollTrigger.defaults({
      toggleActions: 'play none none reverse',
    });

    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();

    return () => {
      // Clean up all ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section id="hero">
          <Hero />
        </section>
        
        {/* About Section */}
        <About />
        
        {/* SDGs Section */}
        <SDGs />
        
        {/* ESG Concept Section */}
        <ESGConcept />
        
        {/* Services Section */}
        <Services />
        
        {/* Stats Section */}
        <Stats />
        
        {/* Why Choose Us Section */}
        <WhyChooseUs />
        
        {/* Projects Section */}
        <Projects />
        
        {/* Testimonials Section */}
        <Testimonials />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;

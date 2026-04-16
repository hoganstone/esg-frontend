import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Linkedin,
  Facebook,
  Twitter,
  Instagram,
  ArrowRight,
  Leaf
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const footerHrefs = {
  services: ['#services', '#services', '#services', '#services'],
  resources: ['#sdgs', '#esg-concept', '#projects', '#'],
  company: ['#about', '#', '#', '#contact'],
};

export default function Footer() {
  const { t } = useTranslation();
  const ctaRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: cta,
      start: 'top 95%',
      onEnter: () => {
        gsap.fromTo(cta,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
        );
      },
      once: true
    });

    // Fallback: if already in view on mount, animate immediately
    const rect = cta.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      gsap.set(cta, { opacity: 1, y: 0 });
    }

    return () => {
      if (triggerRef.current) {
        triggerRef.current.kill();
      }
    };
  }, []);

  const servicesItems = t('footer.links.services.items', { returnObjects: true }) as string[];
  const resourcesItems = t('footer.links.resources.items', { returnObjects: true }) as string[];
  const companyItems = t('footer.links.company.items', { returnObjects: true }) as string[];

  return (
    <footer className="relative w-full bg-[#1a3c1a] dark:bg-[#0d1f0d] overflow-hidden">
      {/* CTA Section */}
      <div
        ref={ctaRef}
        className="relative py-20 lg:py-28"
        style={{ opacity: 0 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            {t('footer.cta.title')}<span className="text-[#5a9d5e]">{t('footer.cta.titleHighlight')}</span>{t('footer.cta.titleEnd')}
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            {t('footer.cta.desc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={scrollToContact}
              className="group bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white px-8 py-6 text-lg rounded-full transition-all duration-300"
            >
              {t('footer.cta.start')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <button
              onClick={scrollToContact}
              className="border border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full transition-all duration-300 bg-transparent cursor-pointer"
            >
              {t('footer.cta.contact')}
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#3a7d3e] flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">ESG永續</span>
              </div>
              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                {t('footer.brand.desc')}
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {[Linkedin, Facebook, Twitter, Instagram].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#3a7d3e] hover:text-white transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.links.services.title')}</h3>
              <ul className="space-y-3">
                {servicesItems.map((label, index) => (
                  <li key={index}>
                    <a
                      href={footerHrefs.services[index]}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.links.resources.title')}</h3>
              <ul className="space-y-3">
                {resourcesItems.map((label, index) => (
                  <li key={index}>
                    <a
                      href={footerHrefs.resources[index]}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.links.company.title')}</h3>
              <ul className="space-y-3">
                {companyItems.map((label, index) => (
                  <li key={index}>
                    <a
                      href={footerHrefs.company[index]}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <h3 className="text-white font-semibold mb-4">{t('footer.newsletter.title')}</h3>
              <p className="text-white/60 text-sm mb-4">
                {t('footer.newsletter.desc')}
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder={t('footer.newsletter.placeholder')}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-[#3a7d3e]"
                />
                <Button className="bg-[#3a7d3e] hover:bg-[#5a9d5e] px-4">
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              {t('footer.bottom.copyright')}
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                {t('footer.bottom.privacy')}
              </a>
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                {t('footer.bottom.terms')}
              </a>
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                {t('footer.bottom.cookies')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

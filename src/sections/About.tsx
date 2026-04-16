import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Target, Heart, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const featureIcons = [Target, Heart, Shield];

export default function About() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsCardRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image: clip-path reveal from left
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(imageRef.current,
            { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
            { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.2, ease: 'power4.out' }
          );
          // Stats card pops in after image
          gsap.fromTo(statsCardRef.current,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.6, delay: 0.8, ease: 'back.out(2)' }
          );
        },
        once: true,
      });

      // Content slides from right
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 72%',
        onEnter: () => {
          gsap.fromTo(contentRef.current,
            { x: 80, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
          );
        },
        once: true,
      });

      // Feature cards stagger with spring
      ScrollTrigger.create({
        trigger: featuresRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(featuresRef.current?.children ?? [],
            { y: 40, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'back.out(1.5)' }
          );
        },
        once: true,
      });

      // Continuous parallax
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          gsap.set(imageRef.current, { y: self.progress * 40 - 20 });
          gsap.set(contentRef.current, { y: -(self.progress * 24 - 12) });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = t('about.features', { returnObjects: true }) as { title: string; desc: string }[];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f5f7f5] dark:bg-gray-800 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            ref={imageRef}
            className="relative lg:-ml-20"
            style={{ opacity: 0 }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/about-us.jpg"
                alt="About Us"
                className="w-full h-[500px] lg:h-[600px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3a7d3e]/30 to-transparent" />
            </div>

            {/* Stats card */}
            <div
              ref={statsCardRef}
              className="absolute -bottom-6 -right-6 lg:right-10 bg-white dark:bg-gray-900 rounded-xl shadow-xl p-6 z-10"
              style={{ opacity: 0 }}
            >
              <div className="text-4xl font-bold text-[#3a7d3e] mb-1">25+</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">{t('about.yearsExp')}</div>
            </div>

            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#d7f7d7] dark:bg-[#1a3c1a] rounded-full -z-10" />
          </div>

          {/* Content */}
          <div ref={contentRef} className="lg:pl-8" style={{ opacity: 0 }}>
            <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4">
              {t('about.tag')}
            </span>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {t('about.title')}<span className="text-[#3a7d3e]">{t('about.titleHighlight')}</span>
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              {t('about.desc1')}
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              {t('about.desc2')}
            </p>

            {/* Features */}
            <div ref={featuresRef} className="grid sm:grid-cols-3 gap-4 mb-8">
              {features.map((feature, index) => {
                const Icon = featureIcons[index];
                return (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                    style={{ opacity: 0 }}
                  >
                    <Icon className="w-8 h-8 text-[#3a7d3e] mb-3" />
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
                  </div>
                );
              })}
            </div>

            <Button className="group bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white px-6 py-5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#3a7d3e]/30">
              {t('about.cta')}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

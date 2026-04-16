import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ChevronRight, Leaf, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

const heroImages = ['/hero-bg-1.jpg', '/hero-bg-2.jpg', '/hero-bg-3.jpg'];

// Floating particle config
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 60 + 16,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 14 + 10,
  delay: Math.random() * 6,
  opacity: Math.random() * 0.12 + 0.04,
}));

// Split string into character spans
function CharSplit({
  text,
  className,
  charClass,
}: {
  text: string;
  className?: string;
  charClass?: string;
}) {
  return (
    <span className={className}>
      {text.split('').map((ch, i) => (
        <span
          key={i}
          className={`gsap-char inline-block ${charClass ?? ''}`}
          style={{ opacity: 0 }}
        >
          {ch === ' ' ? '\u00a0' : ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t } = useTranslation();
  const [currentImage, setCurrentImage] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);
  const particlesRef = useRef<(HTMLDivElement | null)[]>([]);
  const btnInnerRef = useRef<HTMLButtonElement>(null);

  // Magnetic button effect
  const handleBtnMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const btn = btnInnerRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    gsap.to(btn, { x: dx * 0.25, y: dy * 0.25, duration: 0.4, ease: 'power2.out' });
  }, []);

  const handleBtnMouseLeave = useCallback(() => {
    gsap.to(btnInnerRef.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.2 });

      // Badge pop in
      tl.fromTo(badgeRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' }
      );

      // Char split title animation
      const chars = titleRef.current?.querySelectorAll('.gsap-char');
      if (chars?.length) {
        tl.fromTo(chars,
          { y: 80, opacity: 0, rotateX: -60 },
          {
            y: 0, opacity: 1, rotateX: 0,
            duration: 0.7, stagger: 0.025, ease: 'back.out(1.4)',
          },
          '-=0.2'
        );
      }

      tl.fromTo(subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.3'
      );

      tl.fromTo(descRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      );

      tl.fromTo(btnRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
        '-=0.3'
      );

      // Floating particles
      particlesRef.current.forEach((el, i) => {
        if (!el) return;
        const p = PARTICLES[i];
        gsap.set(el, { opacity: 0 });
        gsap.to(el, {
          opacity: p.opacity,
          duration: 1.5,
          delay: p.delay,
          ease: 'power2.out',
        });
        gsap.to(el, {
          y: -40 - Math.random() * 60,
          x: (Math.random() - 0.5) * 40,
          duration: p.duration,
          delay: p.delay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Scroll-driven hero content fade
      gsap.to(heroRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 80,
        opacity: 0.3,
      });
    }, heroRef);

    // Image rotation
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 6000);

    return () => {
      ctx.revert();
      clearInterval(interval);
    };
  }, []);

  // Image crossfade
  useEffect(() => {
    imagesRef.current.forEach((img, index) => {
      if (!img) return;
      gsap.to(img, {
        opacity: index === currentImage ? 1 : 0,
        scale: index === currentImage ? 1.06 : 1,
        duration: 1.6,
        ease: 'power2.inOut',
      });
    });
  }, [currentImage]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const titleMain = t('hero.title');
  const titleHighlight = t('hero.titleHighlight');
  const titleEnd = t('hero.titleEnd');

  return (
    <section ref={heroRef} className="relative w-full h-screen overflow-hidden">
      {/* Background Images */}
      {heroImages.map((src, index) => (
        <div
          key={index}
          ref={(el) => { imagesRef.current[index] = el; }}
          className="absolute inset-0 w-full h-full"
          style={{ opacity: index === 0 ? 1 : 0 }}
        >
          <img src={src} alt="" className="w-full h-full object-cover" />
        </div>
      ))}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#3a7d3e]/25 to-transparent" />

      {/* Floating Particles */}
      {PARTICLES.map((p, i) => (
        <div
          key={p.id}
          ref={(el) => { particlesRef.current[i] = el; }}
          className="absolute rounded-full bg-[#5a9d5e] pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: 0,
            filter: 'blur(2px)',
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div
            ref={badgeRef}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
            style={{ opacity: 0 }}
          >
            <Leaf className="w-4 h-4 text-[#5a9d5e]" />
            <span className="text-sm text-white/90 font-medium">{t('hero.badge')}</span>
          </div>

          {/* Title with char split */}
          <h1
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight leading-tight"
            style={{ fontFamily: 'Montserrat, sans-serif', perspective: '600px' }}
          >
            <CharSplit text={titleMain} />
            <CharSplit text={titleHighlight} charClass="text-[#5a9d5e]" />
            {titleEnd && <CharSplit text={titleEnd} />}
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-xl sm:text-2xl md:text-3xl text-white/90 font-light mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif', opacity: 0 }}
          >
            {t('hero.subtitle')}
          </p>

          {/* Description */}
          <p
            ref={descRef}
            className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: 'Open Sans, sans-serif', opacity: 0 }}
          >
            {t('hero.desc')}
          </p>

          {/* CTA Button with magnetic effect */}
          <div
            ref={btnRef}
            className="inline-block"
            style={{ opacity: 0 }}
            onMouseMove={handleBtnMouseMove}
            onMouseLeave={handleBtnMouseLeave}
          >
            <Button
              ref={btnInnerRef as React.Ref<HTMLButtonElement>}
              onClick={scrollToAbout}
              className="group bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white px-8 py-6 text-lg rounded-full transition-colors duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#3a7d3e]/40"
            >
              {t('hero.cta')}
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown className="w-5 h-5 text-white/60 animate-bounce" />
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-10 right-10 flex gap-2 z-20">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentImage ? 'bg-white w-8' : 'bg-white/40 w-2 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

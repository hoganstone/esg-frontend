import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, TrendingUp, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const reasonIcons = [TrendingUp, CheckCircle2, Globe];

function ReasonCard({
  reason,
  iconIndex,
  cardIndex,
}: {
  reason: { title: string; description: string };
  iconIndex: number;
  cardIndex: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = reasonIcons[iconIndex];

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    gsap.to(card, {
      rotateY: dx * 8, rotateX: -dy * 8, scale: 1.02,
      duration: 0.3, ease: 'power2.out', transformPerspective: 700,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    gsap.to(cardRef.current, {
      rotateY: 0, rotateX: 0, scale: 1,
      duration: 0.6, ease: 'elastic.out(1, 0.5)',
    });
  }, []);

  return (
    <div
      ref={cardRef}
      data-card-index={cardIndex}
      className="group bg-white dark:bg-gray-900 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-default"
      style={{ opacity: 0, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-[#d7f7d7] dark:bg-[#1a3c1a] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3a7d3e] transition-colors duration-300">
          <Icon className="w-5 h-5 text-[#3a7d3e] group-hover:text-white transition-colors duration-300" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1.5 group-hover:text-[#3a7d3e] transition-colors duration-300">
            {reason.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{reason.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      if (titleRef.current) {
        gsap.fromTo(titleRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: titleRef.current, start: 'top 85%', once: true },
          }
        );
      }

      // Center image pop
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(imageRef.current,
            { scale: 0.5, opacity: 0, rotation: -10 },
            { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: 'back.out(1.5)' }
          );
        },
        once: true,
      });

      // Cards stagger from both sides
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => {
          // Left cards
          const leftCards = sectionRef.current?.querySelectorAll('[data-card-index="0"], [data-card-index="2"]');
          if (leftCards) {
            gsap.fromTo(leftCards,
              { x: -60, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.7, stagger: 0.2, ease: 'power3.out' }
            );
          }
          // Right card
          const rightCard = sectionRef.current?.querySelector('[data-card-index="1"]');
          if (rightCard) {
            gsap.fromTo(rightCard,
              { x: 60, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.15 }
            );
          }
        },
        once: true,
      });

      // Continuous orbital ring rotation via GSAP (smoother than CSS)
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 22,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%',
        });
      }

      // Parallax on the whole image block
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          gsap.set(imageRef.current, { y: (self.progress - 0.5) * 40 });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const reasons = t('whyChooseUs.reasons', { returnObjects: true }) as { title: string; description: string }[];

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-[#f5f7f5] dark:bg-gray-800 overflow-hidden"
    >
      <div className="absolute top-20 left-10 w-48 h-48 lg:w-64 lg:h-64 bg-[#d7f7d7] dark:bg-[#1a3c1a] rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-48 h-48 lg:w-64 lg:h-64 bg-[#3a7d3e]/10 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-3" style={{ opacity: 0 }}>
            {t('whyChooseUs.tag')}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif', opacity: 0 }}
          >
            {t('whyChooseUs.title')}<span className="text-[#3a7d3e]">{t('whyChooseUs.titleHighlight')}</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300" style={{ opacity: 0 }}>
            {t('whyChooseUs.desc')}
          </p>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-3 lg:gap-8 lg:items-center gap-8">
          {/* Left cards */}
          <div className="order-2 lg:order-1 space-y-6">
            {[reasons[0], reasons[2]].map((reason, i) => (
              <ReasonCard key={i} reason={reason} iconIndex={i === 0 ? 0 : 2} cardIndex={i === 0 ? 0 : 2} />
            ))}
          </div>

          {/* Center image */}
          <div
            ref={imageRef}
            className="flex justify-center order-first lg:order-2"
            style={{ opacity: 0 }}
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96">
              {/* Outer rotating dashed ring — GSAP controlled */}
              <svg
                ref={ringRef}
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 200 200"
                fill="none"
              >
                <circle
                  cx="100" cy="100" r="96"
                  stroke="#3a7d3e"
                  strokeWidth="1.5"
                  strokeDasharray="8 6"
                  opacity="0.4"
                />
                {/* Accent dots on ring */}
                {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180;
                  const x = 100 + 96 * Math.cos(rad);
                  const y = 100 + 96 * Math.sin(rad);
                  return <circle key={i} cx={x} cy={y} r="3" fill="#5a9d5e" opacity="0.8" />;
                })}
              </svg>

              {/* Inner ring */}
              <div className="absolute inset-4 rounded-full border border-[#5a9d5e]/20" />

              {/* Image */}
              <div className="absolute inset-8 rounded-full overflow-hidden shadow-2xl">
                <img
                  src="/why-choose-us.jpg"
                  alt="Why Choose Us"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3a7d3e]/30 to-transparent" />
              </div>

              {/* Top label */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-900 rounded-full px-4 py-1.5 shadow-lg whitespace-nowrap z-10">
                <span className="text-[#3a7d3e] font-bold text-sm">{t('whyChooseUs.esgExpert')}</span>
              </div>

              {/* Bottom label */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#3a7d3e] rounded-full px-4 py-1.5 shadow-lg whitespace-nowrap z-10">
                <span className="text-white font-bold text-sm">{t('whyChooseUs.since')}</span>
              </div>
            </div>
          </div>

          {/* Right card */}
          <div className="order-3">
            <ReasonCard reason={reasons[1]} iconIndex={1} cardIndex={1} />
          </div>
        </div>
      </div>
    </section>
  );
}

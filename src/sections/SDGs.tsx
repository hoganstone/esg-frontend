import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Heart, Zap, TrendingUp, Users, Leaf } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const goalIcons = [Heart, Zap, TrendingUp, Leaf, Globe, Users];
const goalColors = ['#4c9f38', '#fcc30b', '#a21942', '#bf8b2e', '#3f7e44', '#19486a'];

function SDGCard({
  goal,
  index,
}: {
  goal: { number: string; title: string; description: string };
  index: number;
}) {
  const { t } = useTranslation();
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = goalIcons[index];
  const color = goalColors[index];

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    gsap.to(card, {
      rotateY: dx * 12,
      rotateX: -dy * 12,
      scale: 1.03,
      duration: 0.35,
      ease: 'power2.out',
      transformPerspective: 800,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    gsap.to(cardRef.current, {
      rotateY: 0, rotateX: 0, scale: 1,
      duration: 0.7, ease: 'elastic.out(1, 0.5)',
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm hover:shadow-2xl transition-shadow duration-300 overflow-hidden cursor-default"
      style={{ opacity: 0, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top color bar → full hover fill */}
      <div
        className="absolute top-0 left-0 w-full h-1 transition-all duration-500 group-hover:h-full group-hover:opacity-10"
        style={{ backgroundColor: color }}
      />

      {/* Number badge */}
      <div
        className="inline-flex items-center justify-center w-12 h-12 rounded-xl text-white font-bold text-lg mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: color }}
      >
        {goal.number}
      </div>

      {/* Background icon */}
      <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-25 transition-opacity duration-300">
        <Icon className="w-16 h-16" style={{ color }} />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[#3a7d3e] transition-colors duration-300 relative">
        {goal.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed relative">
        {goal.description}
      </p>

      {/* Learn more arrow */}
      <div
        className="mt-4 flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ color }}
      >
        <span>{t('sdgs.learnMore')}</span>
        <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
}

export default function SDGs() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title stagger
      if (titleRef.current) {
        gsap.fromTo(titleRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: titleRef.current, start: 'top 80%', once: true },
          }
        );
      }

      // Cards wave entrance
      if (cardsRef.current) {
        const cards = Array.from(cardsRef.current.children) as HTMLElement[];
        gsap.fromTo(cards,
          { y: 80, opacity: 0, scale: 0.88 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.65, stagger: { each: 0.1, grid: [2, 3], from: 'start' },
            ease: 'back.out(1.4)',
            scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const sdgGoals = t('sdgs.goals', { returnObjects: true }) as { number: string; title: string; description: string }[];

  return (
    <section
      id="sdgs"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f5f7f5] dark:bg-gray-800 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d7f7d7] dark:bg-[#1a3c1a] rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3a7d3e]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-16">
          <span
            className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4"
            style={{ opacity: 0 }}
          >
            {t('sdgs.tag')}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif', opacity: 0 }}
          >
            {t('sdgs.title')} <span className="text-[#3a7d3e]">{t('sdgs.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300" style={{ opacity: 0 }}>
            {t('sdgs.desc')}
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sdgGoals.map((goal, index) => (
            <SDGCard key={index} goal={goal} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center" style={{ opacity: 0 }} data-reveal>
          <a
            href="https://futurecity.cw.com.tw/article/1867#1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#3a7d3e] font-semibold hover:text-[#5a9d5e] transition-colors group"
          >
            {t('sdgs.viewAll')}
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

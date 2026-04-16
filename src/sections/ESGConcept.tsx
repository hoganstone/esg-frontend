import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TreePine, Users2, Scale, FileText, BookOpen, BarChart3 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const conceptColors = [
  { color: '#3a7d3e', bgColor: '#d7f7d7', icon: BarChart3 },
  { color: '#5a9d5e', bgColor: '#e8f5e9', icon: FileText },
  { color: '#1a3c1a', bgColor: '#c8e6c9', icon: BookOpen },
  { color: '#4caf50', bgColor: '#d7f7d7', icon: Scale },
];

const pillarColors = ['#4caf50', '#2196f3', '#ff9800'];
const pillarIcons = [TreePine, Users2, Scale];

export default function ESGConcept() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const pillarsEl = pillarsRef.current;
    const cards = cardsRef.current;

    if (!pillarsEl || !cards) return;

    const pillarsTrigger = ScrollTrigger.create({
      trigger: pillarsEl,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(pillarsEl.children,
          { y: 60, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'back.out(1.7)' }
        );
      },
      once: true
    });
    triggersRef.current.push(pillarsTrigger);

    const cardsTrigger = ScrollTrigger.create({
      trigger: cards,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(cards.children,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
        );
      },
      once: true
    });
    triggersRef.current.push(cardsTrigger);

    return () => {
      triggersRef.current.forEach(trigger => trigger.kill());
      triggersRef.current = [];
    };
  }, []);

  const pillars = t('esgConcept.pillars', { returnObjects: true }) as { letter: string; title: string; desc: string }[];
  const concepts = t('esgConcept.concepts', { returnObjects: true }) as { title: string; subtitle: string; description: string }[];

  return (
    <section
      id="esg-concept"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-white dark:bg-gray-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4">
            {t('esgConcept.tag')}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            {t('esgConcept.title')}<span className="text-[#3a7d3e]">{t('esgConcept.titleHighlight')}</span>{t('esgConcept.titleEnd')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {t('esgConcept.desc')}
          </p>
        </div>

        {/* ESG Pillars */}
        <div
          ref={pillarsRef}
          className="flex flex-col sm:flex-row justify-center gap-6 mb-20"
        >
          {pillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            const color = pillarColors[index];
            return (
              <div
                key={index}
                className="group relative flex items-center gap-4 bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                style={{ opacity: 0 }}
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl font-bold transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: color }}
                >
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-3xl font-bold" style={{ color }}>
                    {pillar.letter}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">{pillar.title}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{pillar.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Concept Cards */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 gap-6"
        >
          {concepts.map((concept, index) => {
            const { color, bgColor, icon: Icon } = conceptColors[index];
            return (
              <div
                key={index}
                className="group relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 overflow-hidden"
                style={{ opacity: 0 }}
              >
                {/* Background accent */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20 transition-all duration-300 group-hover:scale-150"
                  style={{ backgroundColor: bgColor }}
                />

                {/* Icon */}
                <div
                  className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: bgColor }}
                >
                  <Icon className="w-7 h-7" style={{ color }} />
                </div>

                {/* Content */}
                <div className="relative">
                  <span
                    className="inline-block text-sm font-medium mb-2"
                    style={{ color }}
                  >
                    {concept.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-[#3a7d3e] transition-colors">
                    {concept.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    {concept.description}
                  </p>
                </div>

                {/* Bottom line */}
                <div
                  className="absolute bottom-0 left-0 w-0 h-1 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: color }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

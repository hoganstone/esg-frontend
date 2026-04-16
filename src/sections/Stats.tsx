import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Award, Globe2, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const statNumbers = [
  { number: 500, suffix: '+', icon: Briefcase, progress: 85 },
  { number: 98,  suffix: '%', icon: Award,     progress: 98 },
  { number: 50,  suffix: '',  icon: Globe2,     progress: 70 },
  { number: 25,  suffix: '年', icon: Calendar,  progress: 60 },
];

function StatCard({
  item,
  statNum,
  index,
}: {
  item: { label: string; description: string };
  statNum: typeof statNumbers[0];
  index: number;
}) {
  const [count, setCount] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const card = cardRef.current;
    const bar = barRef.current;
    if (!card) return;

    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });

    const trigger = ScrollTrigger.create({
      trigger: card,
      start: 'top 85%',
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        // Number count-up
        gsap.to({ val: 0 }, {
          val: statNum.number,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function () {
            setCount(Math.floor((this.targets()[0] as { val: number }).val));
          },
        });

        // Progress bar fill
        gsap.to(bar, {
          scaleX: statNum.progress / 100,
          duration: 1.8,
          delay: 0.2,
          ease: 'power3.out',
        });

        // Card glow pulse
        gsap.fromTo(card,
          { boxShadow: '0 0 0px rgba(90,157,94,0)' },
          {
            boxShadow: '0 0 30px rgba(90,157,94,0.3)',
            duration: 1,
            delay: 0.5,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut',
          }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, [statNum]);

  // Hover tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    gsap.to(card, {
      rotateY: dx * 8,
      rotateX: -dy * 8,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateY: 0, rotateX: 0,
      duration: 0.6, ease: 'elastic.out(1, 0.6)',
    });
  };

  const { icon: Icon } = statNum;
  const suffix = index === 3
    ? (navigator?.language?.startsWith('en') ? ' yrs' : '年')
    : statNum.suffix;

  return (
    <div
      ref={cardRef}
      className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300 cursor-default"
      style={{ opacity: 0, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-[#3a7d3e]/20 flex items-center justify-center mb-6 group-hover:bg-[#3a7d3e]/40 transition-colors duration-300">
        <Icon className="w-6 h-6 text-[#5a9d5e]" />
      </div>

      {/* Number */}
      <div className="text-4xl sm:text-5xl font-bold text-white mb-2 tabular-nums">
        {count}{suffix}
      </div>

      {/* Label */}
      <div className="text-lg font-semibold text-white/90 mb-1">{item.label}</div>
      <div className="text-sm text-white/60 mb-5">{item.description}</div>

      {/* Progress bar */}
      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full bg-gradient-to-r from-[#3a7d3e] to-[#5a9d5e] rounded-full"
          style={{ transformOrigin: 'left center', transform: 'scaleX(0)' }}
        />
      </div>
      <div className="text-xs text-white/40 mt-1 text-right">{statNum.progress}%</div>

      {/* Glow */}
      <div className="absolute inset-0 rounded-2xl bg-[#3a7d3e]/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl" />
    </div>
  );
}

export default function Stats() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      if (titleRef.current) {
        gsap.fromTo(titleRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: titleRef.current, start: 'top 85%', once: true },
          }
        );
      }

      // Cards stagger entrance
      if (cardsRef.current) {
        gsap.fromTo(Array.from(cardsRef.current.children),
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: cardsRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const statsItems = t('stats.items', { returnObjects: true }) as { label: string; description: string }[];

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#1a3c1a] dark:bg-[#0d1f0d] overflow-hidden"
    >
      {/* Dot grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
        backgroundSize: '40px 40px',
      }} />

      {/* Gradient top/bottom */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

      {/* Floating glow orbs */}
      <div className="absolute -top-20 left-1/4 w-80 h-80 bg-[#3a7d3e]/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute -bottom-20 right-1/4 w-80 h-80 bg-[#5a9d5e]/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1.5s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#5a9d5e] font-semibold text-sm tracking-wider uppercase mb-4" style={{ opacity: 0 }}>
            {t('stats.tag')}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif', opacity: 0 }}
          >
            {t('stats.title')}<span className="text-[#5a9d5e]">{t('stats.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-white/70" style={{ opacity: 0 }}>
            {t('stats.desc')}
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsItems.map((item, index) => (
            <StatCard
              key={index}
              index={index}
              item={item}
              statNum={statNumbers[index]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

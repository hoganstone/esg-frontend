import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Award, Globe2, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { 
    number: 500, 
    suffix: '+', 
    label: '項目完成', 
    description: '成功協助企業完成永續轉型',
    icon: Briefcase 
  },
  { 
    number: 98, 
    suffix: '%', 
    label: '客戶滿意度', 
    description: '持續提供優質服務',
    icon: Award 
  },
  { 
    number: 50, 
    suffix: '', 
    label: '國家覆蓋', 
    description: '全球永續發展網絡',
    icon: Globe2 
  },
  { 
    number: 25, 
    suffix: '年', 
    label: '產業經驗', 
    description: '深耕永續發展領域',
    icon: Calendar 
  },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top 85%',
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;
        
        gsap.to({ val: 0 }, {
          val: value,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function() {
            setCount(Math.floor(this.targets()[0].val));
          }
        });
      },
      once: true
    });

    return () => trigger.kill();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: cards,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(cards.children,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
        );
      },
      once: true
    });

    return () => {
      if (triggerRef.current) {
        triggerRef.current.kill();
      }
    };
  }, []);

  return (
    <section 
      id="stats"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#1a3c1a] overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Gradient overlays */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#5a9d5e] font-semibold text-sm tracking-wider uppercase mb-4">
            我們的成果
          </span>
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            數據與<span className="text-[#5a9d5e]">成就</span>
          </h2>
          <p className="text-lg text-white/70">
            用數據說話，見證我們在永續發展領域的專業實力
          </p>
        </div>

        {/* Stats Grid */}
        <div 
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
                style={{ opacity: 0 }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#3a7d3e]/20 flex items-center justify-center mb-6 group-hover:bg-[#3a7d3e]/30 transition-colors">
                  <Icon className="w-6 h-6 text-[#5a9d5e]" />
                </div>

                {/* Number */}
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                  <AnimatedNumber value={stat.number} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <div className="text-lg font-semibold text-white/90 mb-2">
                  {stat.label}
                </div>

                {/* Description */}
                <div className="text-sm text-white/60">
                  {stat.description}
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-[#3a7d3e]/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

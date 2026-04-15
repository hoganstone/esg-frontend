import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Heart, Zap, TrendingUp, Users, Leaf } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const sdgGoals = [
  {
    number: '03',
    title: '良好健康與福祉',
    description: '確保健康的生活方式，促進各年齡層人群的福祉',
    icon: Heart,
    color: '#4c9f38'
  },
  {
    number: '07',
    title: '經濟適用的清潔能源',
    description: '確保人人獲得負擔得起、可靠和永續的現代能源',
    icon: Zap,
    color: '#fcc30b'
  },
  {
    number: '08',
    title: '體面工作和經濟增長',
    description: '促進持久、包容和永續的經濟增長',
    icon: TrendingUp,
    color: '#a21942'
  },
  {
    number: '12',
    title: '負責任消費和生產',
    description: '確保永續消費和生產模式',
    icon: Leaf,
    color: '#bf8b2e'
  },
  {
    number: '13',
    title: '氣候行動',
    description: '採取緊急行動應對氣候變化及其影響',
    icon: Globe,
    color: '#3f7e44'
  },
  {
    number: '17',
    title: '促進目標實現的夥伴關係',
    description: '加強執行手段，重振永續發展全球夥伴關係',
    icon: Users,
    color: '#19486a'
  }
];

export default function SDGs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || !cards) return;

    // Title animation
    const titleTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(title.children,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
        );
      },
      once: true
    });
    triggersRef.current.push(titleTrigger);

    // Cards animation
    const cardsTrigger = ScrollTrigger.create({
      trigger: cards,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(cards.children,
          { y: 80, opacity: 0, scale: 0.9 },
          { 
            y: 0, 
            opacity: 1, 
            scale: 1,
            duration: 0.6, 
            stagger: 0.1,
            ease: 'power3.out'
          }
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

  return (
    <section 
      id="sdgs"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f5f7f5] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d7f7d7] rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#3a7d3e]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-16">
          <span 
            className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4"
            style={{ opacity: 0 }}
          >
            聯合國永續發展目標
          </span>
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif', opacity: 0 }}
          >
            SDGs <span className="text-[#3a7d3e]">永續發展目標</span>
          </h2>
          <p 
            className="text-lg text-gray-600"
            style={{ opacity: 0 }}
          >
            2015年聯合國宣布「2030永續發展目標」，包含17項核心目標及169項細項目標，
            涵蓋「經濟成長」、「社會進步」及「環境保護」三大面向
          </p>
        </div>

        {/* SDG Cards Grid */}
        <div 
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sdgGoals.map((goal, index) => {
            const Icon = goal.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                style={{ opacity: 0 }}
              >
                {/* Color accent */}
                <div 
                  className="absolute top-0 left-0 w-full h-1 transition-all duration-300 group-hover:h-full group-hover:opacity-10"
                  style={{ backgroundColor: goal.color }}
                />

                {/* Number badge */}
                <div 
                  className="inline-flex items-center justify-center w-12 h-12 rounded-xl text-white font-bold text-lg mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: goal.color }}
                >
                  {goal.number}
                </div>

                {/* Icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="w-16 h-16" style={{ color: goal.color }} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#3a7d3e] transition-colors">
                  {goal.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {goal.description}
                </p>

                {/* Hover arrow */}
                <div className="mt-4 flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: goal.color }}>
                  <span>了解更多</span>
                  <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a 
            href="https://futurecity.cw.com.tw/article/1867#1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#3a7d3e] font-semibold hover:text-[#5a9d5e] transition-colors"
          >
            查看全部17項SDGs核心目標
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

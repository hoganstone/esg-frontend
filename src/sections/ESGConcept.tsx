import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TreePine, Users2, Scale, FileText, BookOpen, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const esgConcepts = [
  {
    title: 'ESG',
    subtitle: '環境、社會、治理',
    description: 'ESG分別是環境（E，Environment）、社會（S，Social）以及公司治理（G，Governance）的縮寫，是一種新型態評估企業的數據與指標，代表企業社會責任，許多企業或投資人會將ESG評分，視為評估一間企業是否永續經營重要的指標及投資決策。',
    icon: BarChart3,
    color: '#3a7d3e',
    bgColor: '#d7f7d7'
  },
  {
    title: 'CSR',
    subtitle: '企業永續報告書',
    description: '企業永續報告書（Corporate Sustainability Reports，簡稱CSR）係指企業為展現其善盡社會責任之承諾、績效及成果所進行之資訊揭露。通常以出版報告書及以網頁等數位化之資訊呈現，旨在揭露企業於經濟、環境、社會各層面議題的策略、作為與績效。',
    icon: FileText,
    color: '#5a9d5e',
    bgColor: '#e8f5e9'
  },
  {
    title: 'GRI準則',
    subtitle: '全球永續性報告準則',
    description: '全球永續性報告協會（Global Reporting Initiative，簡稱GRI）發布主要為經濟、環境和社會影響等非財務資訊面的永續發展報告揭露架構。GRI準則讓組織使用一種容易了解的共通語言來報告非財務資訊，其中GRI 403為社會主題400系列中職業健康與安全之揭露準則。',
    icon: BookOpen,
    color: '#1a3c1a',
    bgColor: '#c8e6c9'
  },
  {
    title: 'SASB準則',
    subtitle: '永續會計準則',
    description: '永續會計準則委員會（Sustainability Accounting Standards Board，簡稱SASB）為了使投資者更加了解企業價值並減少評價的落差，制定出更全面、完整，且質化與量化並行的永續資訊揭露標準。SASB準則聚焦在投資者所需與財務績效有關之議題，已公布77項產業特定揭露標準。',
    icon: Scale,
    color: '#4caf50',
    bgColor: '#d7f7d7'
  }
];

const pillars = [
  { letter: 'E', title: '環境', desc: 'Environment', icon: TreePine, color: '#4caf50' },
  { letter: 'S', title: '社會', desc: 'Social', icon: Users2, color: '#2196f3' },
  { letter: 'G', title: '治理', desc: 'Governance', icon: Scale, color: '#ff9800' },
];

export default function ESGConcept() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const pillars = pillarsRef.current;
    const cards = cardsRef.current;

    if (!section || !pillars || !cards) return;

    // Pillars animation
    const pillarsTrigger = ScrollTrigger.create({
      trigger: pillars,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(pillars.children,
          { y: 60, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'back.out(1.7)' }
        );
      },
      once: true
    });
    triggersRef.current.push(pillarsTrigger);

    // Cards animation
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

  return (
    <section 
      id="esg-concept"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4">
            核心概念
          </span>
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            認識<span className="text-[#3a7d3e]">ESG</span>與永續發展
          </h2>
          <p className="text-lg text-gray-600">
            了解永續發展的關鍵名詞與框架，掌握企業永續經營的核心要素
          </p>
        </div>

        {/* ESG Pillars */}
        <div 
          ref={pillarsRef}
          className="flex flex-col sm:flex-row justify-center gap-6 mb-20"
        >
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={index}
                className="group relative flex items-center gap-4 bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                style={{ opacity: 0 }}
              >
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl font-bold transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: pillar.color }}
                >
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-3xl font-bold" style={{ color: pillar.color }}>
                    {pillar.letter}
                  </div>
                  <div className="text-lg font-semibold text-gray-900">{pillar.title}</div>
                  <div className="text-sm text-gray-500">{pillar.desc}</div>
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
          {esgConcepts.map((concept, index) => {
            const Icon = concept.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 overflow-hidden"
                style={{ opacity: 0 }}
              >
                {/* Background accent */}
                <div 
                  className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20 transition-all duration-300 group-hover:scale-150"
                  style={{ backgroundColor: concept.bgColor }}
                />

                {/* Icon */}
                <div 
                  className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: concept.bgColor }}
                >
                  <Icon className="w-7 h-7" style={{ color: concept.color }} />
                </div>

                {/* Content */}
                <div className="relative">
                  <span 
                    className="inline-block text-sm font-medium mb-2"
                    style={{ color: concept.color }}
                  >
                    {concept.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#3a7d3e] transition-colors">
                    {concept.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {concept.description}
                  </p>
                </div>

                {/* Bottom line */}
                <div 
                  className="absolute bottom-0 left-0 w-0 h-1 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: concept.color }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

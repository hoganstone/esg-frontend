import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Users, Building2, Lightbulb, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: '環境管理',
    subtitle: 'Environmental',
    description: '協助企業建立環境管理系統，降低碳排放，實現綠色轉型。我們提供碳盤查、能源管理、廢棄物減量等全方位服務。',
    image: '/service-1.jpg',
    icon: Leaf,
  },
  {
    id: 2,
    title: '社會責任',
    subtitle: 'Social',
    description: '關注員工福祉、供應鏈管理與社區參與。協助企業建立公平的勞動環境，推動多元共融，創造社會價值。',
    image: '/service-2.jpg',
    icon: Users,
  },
  {
    id: 3,
    title: '公司治理',
    subtitle: 'Governance',
    description: '建立透明的治理架構，強化風險管理，確保法規遵循。提升企業誠信與利害關係人信任。',
    image: '/service-3.jpg',
    icon: Building2,
  },
  {
    id: 4,
    title: '永續創新',
    subtitle: 'Innovation',
    description: '結合創新技術與商業模式，開發永續產品與服務。協助企業在綠色經濟中建立競爭優勢。',
    image: '/service-4.jpg',
    icon: Lightbulb,
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: cards,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(Array.from(cards.children),
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' }
        );
      },
      once: true,
    });

    return () => { triggerRef.current?.kill(); };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 lg:mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-3">
            我們的服務
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            可持續發展<span className="text-[#3a7d3e]">解決方案</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            全方位的ESG服務，協助企業實現永續轉型
          </p>
        </div>
      </div>

      {/* Desktop: accordion panels | Mobile: card grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Desktop accordion */}
        <div
          ref={cardsRef}
          className="hidden lg:flex gap-4 h-[560px]"
        >
          {services.map((service, index) => {
            const isActive = activeIndex === index;
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 ease-out ${
                  isActive ? 'flex-[3]' : 'flex-1'
                }`}
                style={{ opacity: 0 }}
              >
                <div className="absolute inset-0">
                  <img src={service.image} alt={service.title} className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? 'scale-110' : 'scale-100'}`} />
                  <div className={`absolute inset-0 transition-opacity duration-500 ${isActive ? 'bg-black/40' : 'bg-black/60'}`} />
                </div>
                <div className="relative h-full flex flex-col justify-end p-8">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-500 ${isActive ? 'bg-white/20 backdrop-blur-sm' : 'bg-white/10'}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                    {isActive && <ArrowUpRight className="w-5 h-5 text-white animate-pulse" />}
                  </div>
                  <p className="text-sm text-white/60 mb-3">{service.subtitle}</p>
                  <div className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-white/80 text-base leading-relaxed">{service.description}</p>
                  </div>
                  <div className={`absolute bottom-0 left-0 h-1 bg-white/30 transition-all duration-500 ${isActive ? 'w-full' : 'w-0'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: 2-column card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="relative overflow-hidden rounded-2xl h-56 sm:h-64"
              >
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-0.5">{service.title}</h3>
                  <p className="text-xs text-white/60 mb-2">{service.subtitle}</p>
                  <p className="text-white/80 text-xs leading-relaxed line-clamp-2">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

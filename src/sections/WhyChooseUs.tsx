import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, TrendingUp, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    title: '成熟的專業知識',
    description: '25年永續發展領域深耕，累積豐富的產業經驗與專業知識，為企業提供最適切的解決方案。',
    icon: TrendingUp,
    position: 'top-left'
  },
  {
    title: '可衡量的影響力',
    description: '建立完善的績效評估機制，確保每一個專案都能產生具體、可量化的永續影響。',
    icon: CheckCircle2,
    position: 'right'
  },
  {
    title: '全球覆蓋網絡',
    description: '服務遍及50個國家，具備跨文化、跨產業的服務能力，協助企業接軌國際永續標準。',
    icon: Globe,
    position: 'bottom-left'
  }
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const cards = cardsRef.current;

    if (!section || !image) return;

    // Image animation
    const imageTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(image,
          { scale: 0, rotation: -180, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 1.2, ease: 'back.out(1.7)' }
        );
      },
      once: true
    });
    triggersRef.current.push(imageTrigger);

    // Cards animation
    cards.forEach((card, index) => {
      if (!card) return;
      
      const cardTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        onEnter: () => {
          gsap.fromTo(card,
            { x: index === 1 ? 100 : -100, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, delay: 0.3 + index * 0.15, ease: 'power3.out' }
          );
        },
        once: true
      });
      triggersRef.current.push(cardTrigger);
    });

    // Floating animation for cards
    cards.forEach((card, index) => {
      if (!card) return;
      gsap.to(card, {
        y: Math.sin(index) * 10,
        duration: 3 + index * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    return () => {
      triggersRef.current.forEach(trigger => trigger.kill());
      triggersRef.current = [];
    };
  }, []);

  return (
    <section 
      id="why-us"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f5f7f5] overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#d7f7d7] rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-[#3a7d3e]/10 rounded-full blur-3xl opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4">
            選擇我們
          </span>
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            為何選擇<span className="text-[#3a7d3e]">我們</span>
          </h2>
          <p className="text-lg text-gray-600">
            專業、經驗、影響力，是我們的核心競爭優勢
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            {reasons.filter((_, i) => i !== 1).map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div
                  key={index}
                  ref={(el) => { cardsRef.current[index === 0 ? 0 : 2] = el; }}
                  className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300"
                  style={{ opacity: 0 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#d7f7d7] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3a7d3e] transition-colors">
                      <Icon className="w-6 h-6 text-[#3a7d3e] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#3a7d3e] transition-colors">
                        {reason.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Image */}
          <div 
            ref={imageRef}
            className="relative flex justify-center"
            style={{ opacity: 0 }}
          >
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#3a7d3e]/30 animate-spin-slow" style={{ animationDuration: '30s' }} />
              
              {/* Middle ring */}
              <div className="absolute inset-4 rounded-full border border-[#5a9d5e]/20" />
              
              {/* Image container */}
              <div className="absolute inset-8 rounded-full overflow-hidden shadow-2xl">
                <img
                  src="/why-choose-us.jpg"
                  alt="Why Choose Us"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3a7d3e]/30 to-transparent" />
              </div>

              {/* Floating badges */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white rounded-full px-4 py-2 shadow-lg">
                <span className="text-[#3a7d3e] font-bold text-sm">ESG Expert</span>
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#3a7d3e] rounded-full px-4 py-2 shadow-lg">
                <span className="text-white font-bold text-sm">Since 1999</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex items-center justify-center lg:justify-start">
            {reasons.filter((_, i) => i === 1).map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div
                  key={index}
                  ref={(el) => { cardsRef.current[1] = el; }}
                  className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 w-full"
                  style={{ opacity: 0 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#d7f7d7] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3a7d3e] transition-colors">
                      <Icon className="w-6 h-6 text-[#3a7d3e] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#3a7d3e] transition-colors">
                        {reason.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

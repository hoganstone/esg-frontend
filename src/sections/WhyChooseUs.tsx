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
  },
  {
    title: '可衡量的影響力',
    description: '建立完善的績效評估機制，確保每一個專案都能產生具體、可量化的永續影響。',
    icon: CheckCircle2,
  },
  {
    title: '全球覆蓋網絡',
    description: '服務遍及50個國家，具備跨文化、跨產業的服務能力，協助企業接軌國際永續標準。',
    icon: Globe,
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !image) return;

    const imageTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(image,
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.5)' }
        );
      },
      once: true,
    });
    triggersRef.current.push(imageTrigger);

    cards.forEach((card, i) => {
      if (!card) return;
      const t = ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        onEnter: () => {
          gsap.fromTo(card,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, delay: i * 0.15, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggersRef.current.push(t);
    });

    return () => {
      triggersRef.current.forEach(t => t.kill());
      triggersRef.current = [];
    };
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-[#f5f7f5] overflow-hidden"
    >
      <div className="absolute top-20 left-10 w-48 h-48 lg:w-64 lg:h-64 bg-[#d7f7d7] rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-20 right-10 w-48 h-48 lg:w-64 lg:h-64 bg-[#3a7d3e]/10 rounded-full blur-3xl opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-3">
            選擇我們
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            為何選擇<span className="text-[#3a7d3e]">我們</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            專業、經驗、影響力，是我們的核心競爭優勢
          </p>
        </div>

        {/* Mobile: Center image first, then cards */}
        {/* Desktop: 3-column layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-3 lg:gap-8 lg:items-center gap-8">

          {/* Center image — mobile: centered, desktop: middle column (order-2) */}
          <div
            ref={imageRef}
            className="flex justify-center order-first lg:order-2"
            style={{ opacity: 0 }}
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#3a7d3e]/30 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-[#5a9d5e]/20" />
              <div className="absolute inset-8 rounded-full overflow-hidden shadow-2xl">
                <img
                  src="/why-choose-us.jpg"
                  alt="Why Choose Us"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3a7d3e]/30 to-transparent" />
              </div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white rounded-full px-4 py-1.5 shadow-lg whitespace-nowrap">
                <span className="text-[#3a7d3e] font-bold text-sm">ESG Expert</span>
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#3a7d3e] rounded-full px-4 py-1.5 shadow-lg whitespace-nowrap">
                <span className="text-white font-bold text-sm">Since 1999</span>
              </div>
            </div>
          </div>

          {/* Cards — mobile: stacked below image, desktop: left & right columns */}
          {/* Left card (desktop col 1) */}
          <div className="order-2 lg:order-1 space-y-6">
            {[reasons[0], reasons[2]].map((reason, i) => {
              const Icon = reason.icon;
              return (
                <div
                  key={i}
                  ref={(el) => { cardsRef.current[i === 0 ? 0 : 2] = el; }}
                  className="group bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300"
                  style={{ opacity: 0 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#d7f7d7] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3a7d3e] transition-colors">
                      <Icon className="w-5 h-5 text-[#3a7d3e] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1.5 group-hover:text-[#3a7d3e] transition-colors">
                        {reason.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right card (desktop col 3) */}
          <div className="order-3 lg:order-3">
            {(() => {
              const reason = reasons[1];
              const Icon = reason.icon;
              return (
                <div
                  ref={(el) => { cardsRef.current[1] = el; }}
                  className="group bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300"
                  style={{ opacity: 0 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#d7f7d7] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3a7d3e] transition-colors">
                      <Icon className="w-5 h-5 text-[#3a7d3e] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1.5 group-hover:text-[#3a7d3e] transition-colors">
                        {reason.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}

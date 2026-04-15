import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    content: '卓越的服務和堅定的承諾。他們協助我們建立了完整的ESG架構，讓我們在永續發展的道路上更加堅定。',
    author: '張明華',
    title: '永續長',
    company: '科技製造業',
    rating: 5
  },
  {
    id: 2,
    content: '真正理解可持續發展的深層意義。不僅提供專業建議，更協助我們將理念落實到日常營運中。',
    author: '李雅芳',
    title: '人資總監',
    company: '金融服務業',
    rating: 5
  },
  {
    id: 3,
    content: '我們ESG旅程中的寶貴夥伴。專業團隊、豐富經驗，協助我們達成多項永續目標。',
    author: '王建國',
    title: '營運長',
    company: '零售業',
    rating: 5
  },
  {
    id: 4,
    content: '從策略規劃到執行落地，全程專業陪伴。讓我們的永續報告獲得國際認可。',
    author: '陳思穎',
    title: '公關經理',
    company: '食品業',
    rating: 5
  }
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: track,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(track.children,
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
      id="testimonials"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f5f7f5] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d7f7d7] rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4">
            客戶評價
          </span>
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            聽聽他們怎麼<span className="text-[#3a7d3e]">說</span>
          </h2>
          <p className="text-lg text-gray-600">
            來自各產業客戶的真實回饋
          </p>
        </div>

        {/* Testimonials Grid */}
        <div 
          ref={trackRef}
          className="grid md:grid-cols-2 gap-6"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300"
              style={{ opacity: 0 }}
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#d7f7d7] flex items-center justify-center group-hover:bg-[#3a7d3e] transition-colors">
                <Quote className="w-6 h-6 text-[#3a7d3e] group-hover:text-white transition-colors" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#fcc30b] text-[#fcc30b]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3a7d3e] to-[#5a9d5e] flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.author[0]}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-sm text-gray-500">
                    {testimonial.title} · {testimonial.company}
                  </div>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#3a7d3e] rounded-b-2xl transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

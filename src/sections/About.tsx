import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Target, Heart, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) return;

    // Image reveal animation
    const imageTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(image,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.2, ease: 'power3.out' }
        );
      },
      once: true
    });
    triggersRef.current.push(imageTrigger);

    // Content slide animation
    const contentTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo(content,
          { x: 100, opacity: 0, filter: 'blur(10px)' },
          { x: 0, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'power3.out', delay: 0.3 }
        );
      },
      once: true
    });
    triggersRef.current.push(contentTrigger);

    // Parallax effect
    const parallaxTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        gsap.set(image, { y: self.progress * 50 - 25 });
        gsap.set(content, { y: self.progress * -30 + 15 });
      }
    });
    triggersRef.current.push(parallaxTrigger);

    return () => {
      triggersRef.current.forEach(trigger => trigger.kill());
      triggersRef.current = [];
    };
  }, []);

  const features = [
    { icon: Target, title: '明確目標', desc: '設定清晰的永續發展目標' },
    { icon: Heart, title: '社會關懷', desc: '關注員工與社區福祉' },
    { icon: Shield, title: '治理健全', desc: '建立透明的治理架構' },
  ];

  return (
    <section 
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f5f7f5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div 
            ref={imageRef}
            className="relative lg:-ml-20"
            style={{ opacity: 0 }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/about-us.jpg"
                alt="About Us"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              {/* Decorative overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3a7d3e]/30 to-transparent" />
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-6 lg:right-10 bg-white rounded-xl shadow-xl p-6 z-10">
              <div className="text-4xl font-bold text-[#3a7d3e] mb-1">25+</div>
              <div className="text-sm text-gray-600">年永續發展經驗</div>
            </div>

            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#d7f7d7] rounded-full -z-10" />
          </div>

          {/* Content */}
          <div 
            ref={contentRef}
            className="lg:pl-8"
            style={{ opacity: 0 }}
          >
            <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4">
              關於我們
            </span>
            
            <h2 
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              推動<span className="text-[#3a7d3e]">積極變革</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              我們將可持續發展融入每一個商業決策，確保為所有利益相關者創造長期價值。
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              透過環境保護、社會責任和健全治理三大支柱，我們協助企業建立永續競爭優勢，
              實現經濟成長與環境保護的雙贏局面。
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <feature.icon className="w-8 h-8 text-[#3a7d3e] mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              ))}
            </div>

            <Button 
              className="group bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white px-6 py-5 rounded-full transition-all duration-300"
            >
              了解更多關於我們
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ChevronRight, Leaf, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const heroImages = [
  '/hero-bg-1.jpg',
  '/hero-bg-2.jpg',
  '/hero-bg-3.jpg',
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Initial animations
    const tl = gsap.timeline({ delay: 0.3 });
    
    tl.fromTo(titleRef.current, 
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo(subtitleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(descRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(btnRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.4'
    );

    // Image slideshow
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Crossfade images
    imagesRef.current.forEach((img, index) => {
      if (img) {
        gsap.to(img, {
          opacity: index === currentImage ? 1 : 0,
          scale: index === currentImage ? 1 : 1.1,
          duration: 1.5,
          ease: 'power2.inOut'
        });
      }
    });
  }, [currentImage]);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Background Images */}
      {heroImages.map((src, index) => (
        <div
          key={index}
          ref={(el) => { imagesRef.current[index] = el; }}
          className="absolute inset-0 w-full h-full"
          style={{ opacity: index === 0 ? 1 : 0 }}
        >
          <img
            src={src}
            alt={`ESG Background ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      
      {/* Green Accent Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#3a7d3e]/20 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <Leaf className="w-4 h-4 text-[#5a9d5e]" />
            <span className="text-sm text-white/90 font-medium">永續發展 · 責任創新</span>
          </div>

          {/* Title */}
          <h1 
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            構建<span className="text-[#5a9d5e]">可持續</span>未來
          </h1>

          {/* Subtitle */}
          <p 
            ref={subtitleRef}
            className="text-xl sm:text-2xl md:text-3xl text-white/90 font-light mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            通過ESG卓越實現負責任增長
          </p>

          {/* Description */}
          <p 
            ref={descRef}
            className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: 'Open Sans, sans-serif' }}
          >
            我們致力於環境保護、社會責任和健全治理，為世代創造持久價值。
            攜手共創更美好的明天。
          </p>

          {/* CTA Button */}
          <div ref={btnRef}>
            <Button 
              onClick={scrollToAbout}
              className="group bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white px-8 py-6 text-lg rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              探索我們的影響力
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-white/60" />
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-10 right-10 flex gap-2 z-20">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImage 
                ? 'bg-white w-8' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: '可再生能源解決方案',
    description: '協助製造業導入太陽能與風能系統，達成碳中和目標。透過能源管理系統優化，降低30%能源成本。',
    image: '/project-1.jpg',
    category: '環境管理',
    stats: { carbon: '-30%', energy: '+45%' },
  },
  {
    id: 2,
    title: '社區發展計畫',
    description: '與在地社區合作，推動教育、健康與環境改善專案。建立企業與社區的永續夥伴關係。',
    image: '/project-2.jpg',
    category: '社會責任',
    stats: { people: '10,000+', communities: '25' },
  },
  {
    id: 3,
    title: '永續供應鏈轉型',
    description: '導入綠色物流與循環經濟模式，建立永續供應鏈管理系統，提升整體供應鏈韌性。',
    image: '/project-3.jpg',
    category: '永續創新',
    stats: { efficiency: '+40%', waste: '-50%' },
  },
];

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: carousel,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(carousel,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
        );
      },
      once: true,
    });

    return () => { triggerRef.current?.kill(); };
  }, []);

  const next = () => setCurrentIndex((p) => (p + 1) % projects.length);
  const prev = () => setCurrentIndex((p) => (p - 1 + projects.length) % projects.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 lg:mb-12 gap-4">
          <div className="max-w-2xl">
            <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-3">
              案例分享
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              我們的<span className="text-[#3a7d3e]">影響力專案</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              實際案例見證我們如何協助企業實現永續轉型
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#3a7d3e] hover:border-[#3a7d3e] hover:text-white transition-all duration-300"
              aria-label="上一個"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#3a7d3e] hover:border-[#3a7d3e] hover:text-white transition-all duration-300"
              aria-label="下一個"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="relative overflow-hidden"
          style={{ opacity: 0 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {projects.map((project, index) => (
              <div key={project.id} className="w-full flex-shrink-0">
                <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                  {/* Image */}
                  <div className="relative group overflow-hidden rounded-2xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-56 sm:h-72 lg:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-[#3a7d3e]">
                        {project.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex gap-3 flex-wrap">
                      {Object.entries(project.stats).map(([key, value], i) => (
                        <div key={i} className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5">
                          <div className="text-lg sm:text-2xl font-bold text-[#3a7d3e]">{value}</div>
                          <div className="text-xs text-gray-600 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:pl-8">
                    <span className="text-5xl sm:text-6xl font-bold text-[#d7f7d7] leading-none">
                      0{index + 1}
                    </span>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mt-2 mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-5 text-sm sm:text-base">
                      {project.description}
                    </p>
                    <button className="inline-flex items-center gap-2 text-[#3a7d3e] font-semibold hover:text-[#5a9d5e] transition-colors group text-sm sm:text-base">
                      查看專案詳情
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6 sm:mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-[#3a7d3e] w-8' : 'bg-gray-300 w-2 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

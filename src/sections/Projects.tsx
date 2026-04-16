import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const projectImages = ['/project-1.jpg', '/project-2.jpg', '/project-3.jpg'];
const projectStats = [
  { carbon: '-30%', energy: '+45%' },
  { people: '10,000+', communities: '25' },
  { efficiency: '+40%', waste: '-50%' },
];

export default function Projects() {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isAnimating = useRef(false);

  const projects = t('projects.items', { returnObjects: true }) as { title: string; description: string; category: string }[];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      if (headerRef.current) {
        gsap.fromTo(headerRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true },
          }
        );
      }

      // Carousel entrance
      if (carouselRef.current) {
        triggerRef.current = ScrollTrigger.create({
          trigger: carouselRef.current,
          start: 'top 80%',
          onEnter: () => {
            gsap.fromTo(carouselRef.current,
              { y: 80, opacity: 0 },
              { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
            );
          },
          once: true,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GSAP-powered slide transition
  const goTo = (index: number) => {
    if (isAnimating.current || index === currentIndex) return;
    isAnimating.current = true;

    const direction = index > currentIndex ? 1 : -1;

    // Animate out current content
    gsap.timeline({
      onComplete: () => {
        setCurrentIndex(index);
        isAnimating.current = false;
      },
    })
      .to(contentRef.current, {
        x: -direction * 60, opacity: 0, duration: 0.35, ease: 'power2.in',
      })
      .to(imgRef.current, {
        scale: 0.95, opacity: 0.5, duration: 0.35, ease: 'power2.in',
      }, '<');
  };

  // Animate in when index changes
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(imgRef.current,
      { scale: 0.95, opacity: 0.5 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out' }
    );
    tl.fromTo(contentRef.current,
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      '<0.1'
    );
  }, [currentIndex]);

  const next = () => goTo((currentIndex + 1) % projects.length);
  const prev = () => goTo((currentIndex - 1 + projects.length) % projects.length);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.targetTouches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  };

  const project = projects[currentIndex];
  const stats = projectStats[currentIndex];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-white dark:bg-gray-900 overflow-hidden"
    >
      {/* Background orbs */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#d7f7d7]/40 dark:bg-[#1a3c1a]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-[#3a7d3e]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 lg:mb-14 gap-4">
          <div className="max-w-2xl" style={{ opacity: 0 }}>
            <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-3">
              {t('projects.tag')}
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {t('projects.title')}<span className="text-[#3a7d3e]">{t('projects.titleHighlight')}</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
              {t('projects.desc')}
            </p>
          </div>

          {/* Nav buttons */}
          <div className="flex gap-3 shrink-0" style={{ opacity: 0 }}>
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-[#3a7d3e] hover:border-[#3a7d3e] hover:text-white text-gray-700 dark:text-gray-300 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center hover:bg-[#3a7d3e] hover:border-[#3a7d3e] hover:text-white text-gray-700 dark:text-gray-300 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={carouselRef}
          className="relative"
          style={{ opacity: 0 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            {/* Image */}
            <div ref={imgRef} className="relative group overflow-hidden rounded-2xl">
              <img
                src={projectImages[currentIndex]}
                alt={project?.title}
                className="w-full h-64 sm:h-80 lg:h-[440px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-[#3a7d3e]">
                  {project?.category}
                </span>
              </div>

              {/* Stats chips */}
              <div className="absolute bottom-4 left-4 right-4 flex gap-3 flex-wrap">
                {stats && Object.entries(stats).map(([key, value], i) => (
                  <div key={i} className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="text-xl font-bold text-[#3a7d3e]">{value}</div>
                    <div className="text-xs text-gray-600 capitalize">{key}</div>
                  </div>
                ))}
              </div>

              {/* Index counter */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-[#3a7d3e]/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-sm font-bold">
                {currentIndex + 1}/{projects.length}
              </div>
            </div>

            {/* Content */}
            <div ref={contentRef} className="lg:pl-4">
              <span className="text-6xl sm:text-7xl font-bold text-[#d7f7d7] dark:text-[#1a3c1a] leading-none select-none">
                0{currentIndex + 1}
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
                {project?.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 text-sm sm:text-base">
                {project?.description}
              </p>
              <button className="inline-flex items-center gap-2 text-[#3a7d3e] font-semibold hover:text-[#5a9d5e] transition-colors group text-sm sm:text-base">
                {t('projects.viewDetails')}
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                className={`h-2 rounded-full transition-all duration-400 ${
                  index === currentIndex
                    ? 'bg-[#3a7d3e] w-10'
                    : 'bg-gray-300 dark:bg-gray-600 w-2 hover:bg-[#5a9d5e] hover:w-4'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

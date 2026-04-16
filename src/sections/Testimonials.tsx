import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const BACKEND = 'https://esg-admin-backend.vercel.app';
const MARQUEE_SPEED = 0.55;

interface TestimonialItem {
  id: string;
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  image: string | null;
}

export default function Testimonials() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const xPos = useRef(0);
  const paused = useRef(false);
  const tickerRef = useRef<gsap.TickerCallback | null>(null);

  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Fetch from backend
  useEffect(() => {
    fetch(`${BACKEND}/api/testimonials`)
      .then(r => r.json())
      .then((data: TestimonialItem[]) => {
        if (Array.isArray(data) && data.length > 0) {
          // Triple for seamless marquee
          setItems([...data, ...data, ...data]);
        }
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  // Title entrance animation (independent of data)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(titleRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: titleRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Start marquee only after data is rendered
  useEffect(() => {
    if (!loaded || items.length === 0) return;

    const track = trackRef.current;
    if (!track) return;

    xPos.current = 0;

    // Wait one frame for DOM to reflect the new items
    const id = requestAnimationFrame(() => {
      const segmentWidth = track.scrollWidth / 3;
      if (segmentWidth <= 0) return;

      tickerRef.current = () => {
        if (paused.current) return;
        xPos.current -= MARQUEE_SPEED;
        if (Math.abs(xPos.current) >= segmentWidth) xPos.current = 0;
        gsap.set(track, { x: xPos.current });
      };
      gsap.ticker.add(tickerRef.current);
    });

    return () => {
      cancelAnimationFrame(id);
      if (tickerRef.current) {
        gsap.ticker.remove(tickerRef.current);
        tickerRef.current = null;
      }
    };
  }, [loaded, items]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-[#f5f7f5] dark:bg-gray-800 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d7f7d7] dark:bg-[#1a3c1a] rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#3a7d3e]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-4" style={{ opacity: 0 }}>
            {t('testimonials.tag')}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif', opacity: 0 }}
          >
            {t('testimonials.title')}<span className="text-[#3a7d3e]">{t('testimonials.titleHighlight')}</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300" style={{ opacity: 0 }}>
            {t('testimonials.desc')}
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => { paused.current = true; }}
        onMouseLeave={() => { paused.current = false; }}
      >
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[#f5f7f5] dark:from-gray-800 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[#f5f7f5] dark:from-gray-800 to-transparent" />

        {!loaded && (
          <div className="flex gap-5 px-4 py-4 overflow-hidden">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-[340px] sm:w-[380px] h-[200px] bg-white dark:bg-gray-900 rounded-2xl animate-pulse" />
            ))}
          </div>
        )}

        {loaded && items.length === 0 && (
          <div className="text-center py-12 text-gray-400 dark:text-gray-500 text-sm">
            {t('testimonials.empty', '暫無客戶評論')}
          </div>
        )}

        {loaded && items.length > 0 && (
          <div
            ref={trackRef}
            className="flex gap-5 will-change-transform py-4 px-4"
            style={{ width: 'max-content' }}
          >
            {items.map((testimonial, idx) => (
              <div
                key={`${testimonial.id}-${idx}`}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex-shrink-0 w-[340px] sm:w-[380px]"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < testimonial.rating ? 'fill-[#fcc30b] text-[#fcc30b]' : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'}`}
                    />
                  ))}
                </div>

                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#d7f7d7] dark:bg-[#1a3c1a] flex items-center justify-center group-hover:bg-[#3a7d3e] transition-colors duration-300">
                  <Quote className="w-5 h-5 text-[#3a7d3e] group-hover:text-white transition-colors duration-300" />
                </div>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 text-sm line-clamp-4">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  {testimonial.image ? (
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3a7d3e] to-[#5a9d5e] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {testimonial.name[0]}
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{testimonial.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {testimonial.position} · {testimonial.company}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#3a7d3e] rounded-b-2xl transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        )}
      </div>

      {loaded && items.length > 0 && (
        <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-6 px-4">
          {t('testimonials.pauseHint', '滑鼠移入暫停自動捲動')}
        </p>
      )}
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Newspaper, Calendar, Tag, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const BACKEND = 'https://esg-admin-backend.vercel.app';

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  category: string;
  publishedAt: string | null;
}

const CATEGORY_COLORS: Record<string, string> = {
  '新聞':    'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  '公告':    'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  'ESG報告': 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400',
  '活動':    'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
  '媒體報導':'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
};

function ArticleCard({ article, index }: { article: Article; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    gsap.set(el, { opacity: 0, y: 40 });
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.6, delay: (index % 3) * 0.1, ease: 'power3.out' });
      },
      once: true,
    });
    return () => trigger.kill();
  }, [index]);

  const catColor = CATEGORY_COLORS[article.category] ?? CATEGORY_COLORS['媒體報導'];
  const dateStr = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })
    : '';

  return (
    <div ref={cardRef} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group hover:shadow-lg transition-shadow duration-300 flex flex-col">
      {/* Cover Image */}
      <div className="h-44 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/20 relative overflow-hidden flex-shrink-0">
        {article.coverImage ? (
          <img src={article.coverImage} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Newspaper className="w-12 h-12 text-green-300 dark:text-green-700" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3">
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${catColor}`}>
            <Tag className="w-3 h-3" />
            {article.category}
          </span>
          {dateStr && (
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Calendar className="w-3 h-3" />
              {dateStr}
            </span>
          )}
        </div>

        <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug mb-2 line-clamp-2 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
          {article.title}
        </h3>

        {article.excerpt && (
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 flex-1">
            {article.excerpt}
          </p>
        )}

        <div className="mt-4 flex items-center text-green-600 dark:text-green-400 text-sm font-medium gap-1 group-hover:gap-2 transition-all">
          閱讀更多
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

export default function News() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(`${BACKEND}/api/news`)
      .then(r => r.json())
      .then(data => { setArticles(Array.isArray(data) ? data : []); setLoaded(true); })
      .catch(() => setLoaded(true));
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const trigger = ScrollTrigger.create({
      trigger: header,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(header.children,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
        );
      },
      once: true,
    });
    return () => trigger.kill();
  }, []);

  const categories = ['全部', ...([...new Set(articles.map(a => a.category))])];
  const filtered = activeCategory === '全部' ? articles : articles.filter(a => a.category === activeCategory);

  return (
    <section ref={sectionRef} id="news" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={headerRef} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
            <Newspaper className="w-4 h-4" />
            最新消息
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            新聞與公告
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            掌握最新永續動態，了解本公司在 ESG 領域的最新進展與成就
          </p>
        </div>

        {/* Category Filter */}
        {articles.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-[#3a7d3e] text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Articles Grid */}
        {!loaded ? (
          <div className="text-center py-16 text-gray-400">載入中...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Newspaper className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>暫無文章</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article, i) => (
              <ArticleCard key={article.id} article={article} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

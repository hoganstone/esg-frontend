import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Download, Calendar, Tag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const BACKEND = 'https://esg-admin-backend.vercel.app';

interface Report {
  id: string;
  title: string;
  year: number;
  fileUrl: string;
  fileSize: number | null;
  category: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  'ESG報告書':       'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  '永續報告書':      'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-400',
  '氣候相關財務揭露':'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  '供應鏈報告':      'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
  '其他':            'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
};

function fmtSize(bytes: number | null) {
  if (!bytes) return null;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function Reports() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(`${BACKEND}/api/reports`)
      .then(r => r.json())
      .then(data => { setReports(Array.isArray(data) ? data : []); setLoaded(true); })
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

  useEffect(() => {
    const list = listRef.current;
    if (!list || reports.length === 0) return;
    const trigger = ScrollTrigger.create({
      trigger: list,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(list.children,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
        );
      },
      once: true,
    });
    return () => trigger.kill();
  }, [reports]);

  // Group by year
  const byYear = reports.reduce<Record<number, Report[]>>((acc, r) => {
    if (!acc[r.year]) acc[r.year] = [];
    acc[r.year].push(r);
    return acc;
  }, {});
  const years = Object.keys(byYear).map(Number).sort((a, b) => b - a);

  return (
    <section ref={sectionRef} id="reports" className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={headerRef} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 rounded-full text-sm font-medium mb-4">
            <FileText className="w-4 h-4" />
            報告下載
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            永續報告書
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            下載本公司歷年 ESG 永續報告書，了解我們在環境、社會與公司治理方面的完整揭露
          </p>
        </div>

        {/* Reports List */}
        {!loaded ? (
          <div className="text-center py-16 text-gray-400">載入中...</div>
        ) : reports.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>報告即將上線，敬請期待</p>
          </div>
        ) : (
          <div ref={listRef} className="space-y-6">
            {years.map(year => (
              <div key={year}>
                {/* Year Label */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-2 px-3 py-1 bg-[#3a7d3e] text-white rounded-full text-sm font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    {year}
                  </div>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
                </div>

                {/* Report Cards */}
                <div className="space-y-3">
                  {byYear[year].map(report => {
                    const catColor = CATEGORY_COLORS[report.category] ?? CATEGORY_COLORS['其他'];
                    const size = fmtSize(report.fileSize);
                    return (
                      <div key={report.id} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 p-4 flex items-center gap-4 hover:shadow-md transition-shadow group">
                        {/* Icon */}
                        <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                          <FileText className="w-6 h-6 text-red-500" />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${catColor}`}>
                              <Tag className="w-3 h-3" />
                              {report.category}
                            </span>
                            {size && <span className="text-xs text-gray-400">PDF · {size}</span>}
                          </div>
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm truncate group-hover:text-[#3a7d3e] dark:group-hover:text-green-400 transition-colors">
                            {report.title}
                          </h3>
                        </div>

                        {/* Download Button */}
                        <a
                          href={report.fileUrl}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white rounded-xl text-sm font-medium transition-colors flex-shrink-0"
                        >
                          <Download className="w-4 h-4" />
                          <span className="hidden sm:inline">下載</span>
                          <Download className="w-3 h-3 sm:hidden" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Note */}
        {reports.length > 0 && (
          <p className="text-center text-sm text-gray-400 mt-10">
            所有報告書均依照 GRI Standards 及相關國際準則編製，並經第三方機構驗證
          </p>
        )}
      </div>
    </section>
  );
}

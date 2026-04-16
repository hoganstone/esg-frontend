import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { BarChart2, TrendingDown, Zap, Droplets } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const BACKEND = 'https://esg-admin-backend.vercel.app';

interface Metric {
  id: string;
  year: number;
  category: string;
  label: string;
  value: number;
  unit: string;
  note?: string | null;
}

const CATEGORY_CONFIG: Record<string, { label: string; color: string; icon: typeof BarChart2; unit: string }> = {
  GHG:          { label: '溫室氣體排放', color: '#3a7d3e', icon: TrendingDown, unit: 'tCO2e' },
  ENERGY:       { label: '能源消耗',     color: '#f59e0b', icon: Zap,          unit: 'kWh' },
  WATER:        { label: '用水量',       color: '#3b82f6', icon: Droplets,     unit: '噸' },
  GENDER_PAY:   { label: '薪酬平等',     color: '#ec4899', icon: BarChart2,    unit: '%' },
  FEMALE_RATIO: { label: '女性比例',     color: '#8b5cf6', icon: BarChart2,    unit: '%' },
  TRAINING:     { label: '員工訓練',     color: '#06b6d4', icon: BarChart2,    unit: '小時/人' },
  WASTE:        { label: '廢棄物',       color: '#78716c', icon: BarChart2,    unit: '公噸' },
};

const PALETTE = ['#3a7d3e', '#5a9d5e', '#86c77a', '#b8e0a8'];

function pivotByYear(metrics: Metric[], category: string) {
  const rows = metrics.filter(m => m.category === category);
  const years = [...new Set(rows.map(m => m.year))].sort();
  const labels = [...new Set(rows.map(m => m.label))];
  return years.map(year => {
    const entry: Record<string, number | string> = { year: String(year) };
    labels.forEach(label => {
      const found = rows.find(m => m.year === year && m.label === label);
      if (found) entry[label] = found.value;
    });
    return entry;
  });
}

export default function ESGData() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [activeCategory, setActiveCategory] = useState('GHG');
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(`${BACKEND}/api/esg-metrics`)
      .then(r => r.json())
      .then(data => { setMetrics(Array.isArray(data) ? data : []); setLoaded(true); })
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

  const availableCategories = Object.keys(CATEGORY_CONFIG).filter(
    cat => metrics.some(m => m.category === cat)
  );
  const cfg = CATEGORY_CONFIG[activeCategory] ?? CATEGORY_CONFIG.GHG;
  const chartData = pivotByYear(metrics, activeCategory);
  const dataKeys = chartData.length > 0
    ? Object.keys(chartData[0]).filter(k => k !== 'year')
    : [];

  return (
    <section ref={sectionRef} id="esg-data" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div ref={headerRef} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 rounded-full text-sm font-medium mb-4">
            <BarChart2 className="w-4 h-4" />
            數據揭露
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            ESG 關鍵指標
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            透明揭露歷年環境、社會與治理數據，展現我們對永續承諾的實踐成果
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {availableCategories.map(cat => {
            const c = CATEGORY_CONFIG[cat];
            const Icon = c.icon;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'text-white shadow-md scale-105'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-green-400'
                }`}
                style={activeCategory === cat ? { backgroundColor: c.color } : {}}
              >
                <Icon className="w-3.5 h-3.5" />
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Chart Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 md:p-8">
          {/* Chart Header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{cfg.label}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">單位：{cfg.unit}</p>
            </div>
            <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              {(['bar', 'line'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setChartType(t)}
                  className={`px-4 py-1.5 rounded text-xs font-medium transition-colors ${
                    chartType === t
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500'
                  }`}
                >
                  {t === 'bar' ? '長條圖' : '折線圖'}
                </button>
              ))}
            </div>
          </div>

          {!loaded ? (
            <div className="h-64 flex items-center justify-center text-gray-400">載入中...</div>
          ) : chartData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-gray-400">暫無數據</div>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              {chartType === 'bar' ? (
                <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                    formatter={(v: number) => [`${v.toLocaleString()} ${cfg.unit}`, '']}
                  />
                  <Legend />
                  {dataKeys.map((key, i) => (
                    <Bar key={key} dataKey={key} fill={PALETTE[i % PALETTE.length]} radius={[4, 4, 0, 0]} />
                  ))}
                </BarChart>
              ) : (
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                    formatter={(v: number) => [`${v.toLocaleString()} ${cfg.unit}`, '']}
                  />
                  <Legend />
                  {dataKeys.map((key, i) => (
                    <Line key={key} type="monotone" dataKey={key} stroke={PALETTE[i % PALETTE.length]} strokeWidth={2} dot={{ r: 5 }} activeDot={{ r: 7 }} />
                  ))}
                </LineChart>
              )}
            </ResponsiveContainer>
          )}
        </div>

        {/* KPI Cards */}
        {loaded && metrics.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: '碳排放減量', value: '22%', sub: '較2021年基準', color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
              { label: '再生能源比例', value: '18.5%', sub: '2024年達成', color: 'text-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
              { label: '女性薪酬比', value: '96.5%', sub: '對男性薪酬', color: 'text-pink-600', bg: 'bg-pink-50 dark:bg-pink-900/20' },
              { label: '員工訓練時數', value: '40.8h', sub: '平均每人每年', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
            ].map(kpi => (
              <div key={kpi.label} className={`${kpi.bg} rounded-xl p-4 text-center`}>
                <div className={`text-2xl font-bold ${kpi.color} mb-1`}>{kpi.value}</div>
                <div className="text-sm font-medium text-gray-800 dark:text-gray-200">{kpi.label}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{kpi.sub}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

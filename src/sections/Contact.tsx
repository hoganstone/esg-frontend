import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle, Send, CreditCard, Loader2, X,
  TreePine, Users2, Scale, Lightbulb, Phone, Mail, Building2, User,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

gsap.registerPlugin(ScrollTrigger);

const BACKEND = 'https://esg-admin-backend.vercel.app';

interface Package {
  id: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  name: string;
  price: number;
  priceLabel: string;
  features: string[];
  badge?: string;
}

const PACKAGES: Package[] = [
  {
    id: 'diagnostic',
    icon: TreePine,
    color: 'text-green-600',
    bg: 'bg-green-50 dark:bg-green-900/20',
    name: 'ESG健診套餐',
    price: 15000,
    priceLabel: 'NT$15,000',
    features: ['現況評估報告', '差距分析矩陣', '改善路徑圖', '1次諮詢會議'],
  },
  {
    id: 'report',
    icon: Scale,
    color: 'text-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    name: 'ESG報告書撰寫',
    price: 50000,
    priceLabel: 'NT$50,000',
    badge: '熱門',
    features: ['年度ESG報告書', 'GRI準則對應', '繁中/英文雙語', '3次審稿修訂'],
  },
  {
    id: 'carbon',
    icon: Lightbulb,
    color: 'text-orange-600',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
    name: '碳盤查認證',
    price: 80000,
    priceLabel: 'NT$80,000',
    features: ['範疇一二三盤查', 'ISO 14064輔導', '碳排放清冊', '第三方驗證協助'],
  },
  {
    id: 'strategy',
    icon: Users2,
    color: 'text-purple-600',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    name: '永續策略規劃',
    price: 120000,
    priceLabel: 'NT$120,000',
    features: ['5年永續藍圖', 'KPI指標設計', '利害關係人管理', '董事會簡報素材'],
  },
];

type Mode = 'inquiry' | 'order';

const INQUIRY_SUBJECTS = [
  '碳盤查服務諮詢',
  'ESG報告書撰寫',
  '永續策略規劃',
  '企業永續培訓',
  'SDGs目標對接',
  '其他問題',
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  selectedPackage: string;
  message: string;
}

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const packagesRef = useRef<HTMLDivElement>(null);

  const [mode, setMode] = useState<Mode>('inquiry');
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', company: '', subject: '', selectedPackage: '', message: '',
  });
  const [state, setState] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        gsap.fromTo(titleRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: titleRef.current, start: 'top 85%', once: true },
          }
        );
      }
      if (packagesRef.current) {
        gsap.fromTo(Array.from(packagesRef.current.children),
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1,
            duration: 0.6, stagger: 0.1, ease: 'back.out(1.4)',
            scrollTrigger: { trigger: packagesRef.current, start: 'top 85%', once: true },
          }
        );
      }
      if (formRef.current) {
        gsap.fromTo(formRef.current,
          { x: 60, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: formRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [key]: e.target.value }));

  const selectedPkg = PACKAGES.find(p => p.id === form.selectedPackage);

  // Submit as free inquiry
  const submitInquiry = async () => {
    setState('loading');
    setErrorMsg('');
    try {
      const res = await fetch(`${BACKEND}/api/inquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          subject: form.subject || (form.selectedPackage ? `諮詢：${selectedPkg?.name ?? form.selectedPackage}` : '免費ESG諮詢'),
          message: form.message || '希望安排免費諮詢',
        }),
      });
      if (!res.ok) {
        const j = await res.json();
        throw new Error(j.error ?? '送出失敗');
      }
      setState('success');
    } catch (e: unknown) {
      setState('error');
      setErrorMsg(e instanceof Error ? e.message : '送出失敗，請稍後再試');
    }
  };

  // Submit as paid order → redirect to ECPay
  const submitOrder = async () => {
    if (!selectedPkg) {
      setErrorMsg('請先選擇服務套餐');
      return;
    }
    setState('loading');
    setErrorMsg('');
    try {
      const res = await fetch(`${BACKEND}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          company: form.company,
          serviceName: selectedPkg.name,
          price: selectedPkg.price,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? '建立訂單失敗');

      // Build hidden form and submit to ECPay
      const { ecpayUrl, ecpayParams } = data;
      const form_ = document.createElement('form');
      form_.method = 'POST';
      form_.action = ecpayUrl;
      form_.target = '_blank';
      Object.entries(ecpayParams as Record<string, string>).forEach(([k, v]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = k;
        input.value = v;
        form_.appendChild(input);
      });
      document.body.appendChild(form_);
      form_.submit();
      document.body.removeChild(form_);
      setState('success');
    } catch (e: unknown) {
      setState('error');
      setErrorMsg(e instanceof Error ? e.message : '建立訂單失敗，請稍後再試');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) { setErrorMsg('請填寫姓名與Email'); return; }
    if (mode === 'inquiry' && !form.subject) { setErrorMsg('請選擇諮詢主題'); return; }
    mode === 'inquiry' ? submitInquiry() : submitOrder();
  };

  const reset = () => { setState('idle'); setForm({ name:'', email:'', phone:'', company:'', subject:'', selectedPackage:'', message:'' }); };

  const inputClass = "w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#3a7d3e] text-sm placeholder:text-gray-400";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-white dark:bg-gray-900 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d7f7d7]/30 dark:bg-[#1a3c1a]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#3a7d3e]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-[#3a7d3e] font-semibold text-sm tracking-wider uppercase mb-3" style={{ opacity: 0 }}>
            {t('contact.tag', '服務預約')}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            style={{ fontFamily: 'Montserrat, sans-serif', opacity: 0 }}
          >
            {t('contact.title', '選擇適合您的')}<span className="text-[#3a7d3e]">{t('contact.titleHighlight', 'ESG套餐')}</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300" style={{ opacity: 0 }}>
            {t('contact.desc', '從免費諮詢到完整策略規劃，我們為每個企業量身打造永續方案')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Packages */}
          <div>
            <div ref={packagesRef} className="grid sm:grid-cols-2 gap-4">
              {PACKAGES.map(pkg => {
                const Icon = pkg.icon;
                const isSelected = form.selectedPackage === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => {
                      setForm(prev => ({ ...prev, selectedPackage: pkg.id }));
                      setMode('order');
                    }}
                    className={`relative text-left p-5 rounded-2xl border-2 transition-all duration-300 group ${
                      isSelected
                        ? 'border-[#3a7d3e] bg-[#f0faf0] dark:bg-[#1a3c1a]/30 shadow-lg'
                        : 'border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-[#3a7d3e]/50 hover:shadow-md'
                    }`}
                    style={{ opacity: 0 }}
                  >
                    {pkg.badge && (
                      <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 bg-[#3a7d3e] text-white text-xs font-bold rounded-full">
                        {pkg.badge}
                      </span>
                    )}

                    <div className={`w-10 h-10 ${pkg.bg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-5 h-5 ${pkg.color}`} />
                    </div>

                    <div className="font-bold text-gray-900 dark:text-white text-sm mb-1">{pkg.name}</div>
                    <div className="text-xl font-bold text-[#3a7d3e] mb-3">{pkg.priceLabel}</div>

                    <ul className="space-y-1">
                      {pkg.features.map(f => (
                        <li key={f} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                          <CheckCircle className="w-3.5 h-3.5 text-[#3a7d3e] flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {isSelected && (
                      <div className="absolute top-3 right-3 w-5 h-5 bg-[#3a7d3e] rounded-full flex items-center justify-center">
                        <CheckCircle className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Free consult note */}
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-dashed border-gray-200 dark:border-gray-600">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                💡 {t('contact.freeNote', '不確定哪個方案適合？點選「送出免費諮詢」，我們會在 1 個工作日內與您聯繫。')}
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div ref={formRef} style={{ opacity: 0 }}>
            {state === 'success' ? (
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-10 text-center shadow-sm">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {mode === 'inquiry' ? '諮詢已送出！' : '訂單已建立，正在前往付款...'}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
                  {mode === 'inquiry' ? '我們將於 1 個工作日內回覆您的諮詢。' : '請在新視窗完成 ECPay 付款流程。'}
                </p>
                <button onClick={reset} className="px-6 py-2.5 bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white rounded-xl text-sm font-medium transition-colors">
                  再次送出
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-8 shadow-sm space-y-4">
                {/* Mode toggle */}
                <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded-xl p-1 mb-2">
                  {[
                    { key: 'inquiry', label: '免費諮詢', icon: Send },
                    { key: 'order',   label: '立即預約付款', icon: CreditCard },
                  ].map(m => (
                    <button key={m.key} type="button" onClick={() => setMode(m.key as Mode)}
                      className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-colors ${
                        mode === m.key ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400'
                      }`}>
                      <m.icon className="w-4 h-4" />
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* Selected package summary */}
                {mode === 'order' && selectedPkg && (
                  <div className="flex items-center justify-between p-3 bg-[#f0faf0] dark:bg-[#1a3c1a]/30 rounded-xl border border-[#3a7d3e]/20">
                    <div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">{selectedPkg.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">已選擇套餐</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-[#3a7d3e]">{selectedPkg.priceLabel}</span>
                      <button type="button" onClick={() => setForm(p => ({ ...p, selectedPackage: '' }))} className="text-gray-400 hover:text-gray-600">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {mode === 'order' && !selectedPkg && (
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800 text-sm text-yellow-700 dark:text-yellow-300">
                    請從左側選擇一個服務套餐
                  </div>
                )}

                {/* Fields */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5 flex items-center gap-1">
                      <User className="w-3.5 h-3.5" /> 姓名 <span className="text-red-400">*</span>
                    </label>
                    <input required value={form.name} onChange={set('name')} placeholder="王小明" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" /> Email <span className="text-red-400">*</span>
                    </label>
                    <input required type="email" value={form.email} onChange={set('email')} placeholder="you@company.com" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" /> 聯絡電話
                    </label>
                    <input value={form.phone} onChange={set('phone')} placeholder="+886 2 xxxx xxxx" className={inputClass} />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" /> 公司/機構
                    </label>
                    <input value={form.company} onChange={set('company')} placeholder="XX股份有限公司" className={inputClass} />
                  </div>
                </div>

                {/* Subject (for inquiry mode) */}
                {mode === 'inquiry' && (
                  <div>
                    <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5 block">
                      諮詢主題 <span className="text-red-400">*</span>
                    </label>
                    <select required={mode === 'inquiry'} value={form.subject} onChange={set('subject')} className={inputClass}>
                      <option value="">請選擇諮詢主題</option>
                      {INQUIRY_SUBJECTS.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Service select (for inquiry mode) */}
                {mode === 'inquiry' && (
                  <div>
                    <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5 block">有興趣的服務（選填）</label>
                    <select value={form.selectedPackage} onChange={set('selectedPackage')} className={inputClass}>
                      <option value="">不確定，希望先諮詢</option>
                      {PACKAGES.map(p => (
                        <option key={p.id} value={p.id}>{p.name} — {p.priceLabel}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1.5 block">留言/需求說明</label>
                  <textarea
                    value={form.message}
                    onChange={set('message')}
                    rows={4}
                    placeholder="請簡述貴公司目前的ESG現況與需求..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Error */}
                {(state === 'error' || errorMsg) && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">
                    {errorMsg || '發生錯誤，請稍後再試'}
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-3 pt-2">
                  {mode === 'order' ? (
                    <button
                      type="submit"
                      disabled={state === 'loading' || !selectedPkg}
                      className="flex-1 py-3.5 bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white rounded-xl font-semibold text-sm transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg hover:shadow-[#3a7d3e]/30"
                    >
                      {state === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <CreditCard className="w-4 h-4" />}
                      {state === 'loading' ? '處理中...' : `前往付款 ${selectedPkg?.priceLabel ?? ''}`}
                    </button>
                  ) : (
                    <>
                      <button
                        type="submit"
                        disabled={state === 'loading'}
                        className="flex-1 py-3.5 bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white rounded-xl font-semibold text-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                      >
                        {state === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                        {state === 'loading' ? '送出中...' : '送出免費諮詢'}
                      </button>
                    </>
                  )}
                </div>

                <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
                  送出即表示您同意我們的隱私政策。付款透過綠界科技 ECPay 安全處理。
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

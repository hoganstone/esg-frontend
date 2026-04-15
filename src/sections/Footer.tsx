import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Linkedin, 
  Facebook, 
  Twitter, 
  Instagram,
  ArrowRight,
  Leaf
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  services: [
    { label: '環境管理', href: '#services' },
    { label: '社會責任', href: '#services' },
    { label: '公司治理', href: '#services' },
    { label: '永續創新', href: '#services' },
  ],
  resources: [
    { label: 'SDGs目標', href: '#sdgs' },
    { label: 'ESG指南', href: '#esg-concept' },
    { label: '案例分享', href: '#projects' },
    { label: '常見問題', href: '#' },
  ],
  company: [
    { label: '關於我們', href: '#about' },
    { label: '我們的團隊', href: '#' },
    { label: '加入我們', href: '#' },
    { label: '聯絡我們', href: '#contact' },
  ],
};

export default function Footer() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: cta,
      start: 'top 90%',
      onEnter: () => {
        gsap.fromTo(cta,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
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
    <footer className="relative w-full bg-[#1a3c1a] overflow-hidden">
      {/* CTA Section */}
      <div 
        ref={ctaRef}
        className="relative py-20 lg:py-28"
        style={{ opacity: 0 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            準備好創造<span className="text-[#5a9d5e]">不同</span>了嗎？
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            讓我們攜手合作，為您的企業打造永續發展的未來
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="group bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white px-8 py-6 text-lg rounded-full transition-all duration-300"
            >
              開始合作
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full transition-all duration-300"
            >
              聯絡我們
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#3a7d3e] flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">ESG永續</span>
              </div>
              <p className="text-white/60 text-sm mb-6 leading-relaxed">
                致力於協助企業實現永續發展目標，創造經濟、環境與社會的三贏局面。
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {[Linkedin, Facebook, Twitter, Instagram].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#3a7d3e] hover:text-white transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-semibold mb-4">服務項目</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-semibold mb-4">資源中心</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-semibold mb-4">關於公司</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <h3 className="text-white font-semibold mb-4">訂閱電子報</h3>
              <p className="text-white/60 text-sm mb-4">
                獲取最新的永續發展資訊與趨勢
              </p>
              <div className="flex gap-2">
                <Input 
                  type="email"
                  placeholder="您的Email"
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-[#3a7d3e]"
                />
                <Button className="bg-[#3a7d3e] hover:bg-[#5a9d5e] px-4">
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2024 ESG永續發展. 保留所有權利.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                隱私政策
              </a>
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                使用條款
              </a>
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                Cookie設定
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

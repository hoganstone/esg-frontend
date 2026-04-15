import { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: '首頁', href: '#hero' },
  { label: '關於我們', href: '#about' },
  { label: 'SDGs', href: '#sdgs' },
  { label: 'ESG概念', href: '#esg-concept' },
  { label: '服務項目', href: '#services' },
  { label: '案例分享', href: '#projects' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav 
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${isScrolled 
            ? 'bg-white/90 backdrop-blur-lg shadow-sm py-3' 
            : 'bg-transparent py-5'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
              className="flex items-center gap-2"
            >
              <div 
                className={`
                  w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                  ${isScrolled ? 'bg-[#3a7d3e]' : 'bg-white/20 backdrop-blur-sm'}
                `}
              >
                <Leaf className={`w-6 h-6 ${isScrolled ? 'text-white' : 'text-white'}`} />
              </div>
              <span 
                className={`
                  text-xl font-bold transition-colors
                  ${isScrolled ? 'text-gray-900' : 'text-white'}
                `}
              >
                ESG永續
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className={`
                    text-sm font-medium transition-colors hover:text-[#3a7d3e]
                    ${isScrolled ? 'text-gray-700' : 'text-white/90'}
                  `}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button 
                className={`
                  rounded-full px-6 transition-all duration-300
                  ${isScrolled 
                    ? 'bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white' 
                    : 'bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30'
                  }
                `}
              >
                聯絡我們
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`
                lg:hidden w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                ${isScrolled ? 'text-gray-900' : 'text-white'}
              `}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`
          fixed inset-0 z-40 lg:hidden transition-all duration-500
          ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
        `}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Menu Panel */}
        <div 
          className={`
            absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-xl transition-transform duration-500
            ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
          `}
        >
          <div className="p-6 pt-20">
            <div className="space-y-4">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className="block py-3 text-lg font-medium text-gray-900 hover:text-[#3a7d3e] transition-colors border-b border-gray-100"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-8">
              <Button className="w-full bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white rounded-full py-6">
                聯絡我們
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

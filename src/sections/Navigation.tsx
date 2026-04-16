import { useState, useEffect } from 'react';
import { Menu, X, Leaf, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/hooks/useTheme';

const LANGUAGES = [
  { code: 'zh-TW', label: 'TW' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: 'JP' },
];

export default function Navigation() {
  const { t, i18n } = useTranslation();
  const { isDark, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: t('navigation.home'), href: '#hero' },
    { label: t('navigation.about'), href: '#about' },
    { label: t('navigation.sdgs'), href: '#sdgs' },
    { label: t('navigation.esgConcept'), href: '#esg-concept' },
    { label: t('navigation.services'), href: '#services' },
    { label: t('navigation.projects'), href: '#projects' },
  ];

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

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
  };

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${isScrolled
            ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg shadow-sm py-3'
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
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span
                className={`
                  text-xl font-bold transition-colors
                  ${isScrolled ? 'text-gray-900 dark:text-white' : 'text-white'}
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
                    ${isScrolled ? 'text-gray-700 dark:text-gray-200' : 'text-white/90'}
                  `}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Controls */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Language Switcher */}
              <div className="flex items-center gap-1">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`
                      px-2.5 py-1 rounded-full text-xs font-semibold transition-all duration-200
                      ${i18n.language === lang.code
                        ? 'bg-[#3a7d3e] text-white shadow-sm'
                        : isScrolled
                          ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                          : 'text-white/80 hover:bg-white/20'
                      }
                    `}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={toggleTheme}
                className={`
                  w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300
                  ${isScrolled
                    ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    : 'text-white/80 hover:bg-white/20'
                  }
                `}
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* CTA Button */}
              <Button
                onClick={() => scrollToSection('#contact')}
                className={`
                  rounded-full px-6 transition-all duration-300
                  ${isScrolled
                    ? 'bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white'
                    : 'bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/30'
                  }
                `}
              >
                {t('navigation.contact')}
              </Button>
            </div>

            {/* Mobile: dark toggle + hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={toggleTheme}
                className={`
                  w-9 h-9 rounded-full flex items-center justify-center transition-all
                  ${isScrolled ? 'text-gray-900 dark:text-white' : 'text-white'}
                `}
                aria-label="Toggle dark mode"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`
                  w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                  ${isScrolled ? 'text-gray-900 dark:text-white' : 'text-white'}
                `}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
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
            absolute top-0 right-0 w-full max-w-sm h-full bg-white dark:bg-gray-900 shadow-xl transition-transform duration-500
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
                  className="block py-3 text-lg font-medium text-gray-900 dark:text-white hover:text-[#3a7d3e] dark:hover:text-[#5a9d5e] transition-colors border-b border-gray-100 dark:border-gray-700"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Mobile Language Switcher */}
            <div className="flex items-center gap-2 mt-6">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`
                    px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-200
                    ${i18n.language === lang.code
                      ? 'bg-[#3a7d3e] text-white'
                      : 'text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-[#3a7d3e] hover:text-[#3a7d3e]'
                    }
                  `}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <Button
                onClick={() => scrollToSection('#contact')}
                className="w-full bg-[#3a7d3e] hover:bg-[#5a9d5e] text-white rounded-full py-6"
              >
                {t('navigation.contact')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

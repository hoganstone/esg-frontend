import {
  Linkedin,
  Facebook,
  Twitter,
  Instagram,
  ArrowRight,
  Leaf
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

const footerHrefs = {
  services: ['#services', '#services', '#services', '#services'],
  resources: ['#sdgs', '#esg-concept', '#projects', '#'],
  company: ['#about', '#', '#', '#contact'],
};

export default function Footer() {
  const { t } = useTranslation();

  const servicesItems = t('footer.links.services.items', { returnObjects: true }) as string[];
  const resourcesItems = t('footer.links.resources.items', { returnObjects: true }) as string[];
  const companyItems = t('footer.links.company.items', { returnObjects: true }) as string[];

  return (
    <footer className="relative w-full bg-[#1a3c1a] dark:bg-[#0d1f0d] overflow-hidden">
      {/* Main Footer */}
      <div>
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
                {t('footer.brand.desc')}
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
              <h3 className="text-white font-semibold mb-4">{t('footer.links.services.title')}</h3>
              <ul className="space-y-3">
                {servicesItems.map((label, index) => (
                  <li key={index}>
                    <a
                      href={footerHrefs.services[index]}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.links.resources.title')}</h3>
              <ul className="space-y-3">
                {resourcesItems.map((label, index) => (
                  <li key={index}>
                    <a
                      href={footerHrefs.resources[index]}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.links.company.title')}</h3>
              <ul className="space-y-3">
                {companyItems.map((label, index) => (
                  <li key={index}>
                    <a
                      href={footerHrefs.company[index]}
                      className="text-white/60 hover:text-[#5a9d5e] transition-colors text-sm"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <h3 className="text-white font-semibold mb-4">{t('footer.newsletter.title')}</h3>
              <p className="text-white/60 text-sm mb-4">
                {t('footer.newsletter.desc')}
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder={t('footer.newsletter.placeholder')}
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
              {t('footer.bottom.copyright')}
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                {t('footer.bottom.privacy')}
              </a>
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                {t('footer.bottom.terms')}
              </a>
              <a href="#" className="text-white/40 hover:text-white/60 text-sm transition-colors">
                {t('footer.bottom.cookies')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import zhTW from './locales/zh-TW';
import en from './locales/en';
import ja from './locales/ja';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'zh-TW': { translation: zhTW },
      en: { translation: en },
      ja: { translation: ja },
    },
    fallbackLng: 'zh-TW',
    supportedLngs: ['zh-TW', 'en', 'ja'],
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'esg-lang',
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;

// src/utils/i18n.js
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

// Import all translations
import en from '@/locales/en/translation.json'
import hi from '@/locales/hi/translation.json'
import mr from '@/locales/mr/translation.json'
import ta from '@/locales/ta/translation.json'
import te from '@/locales/te/translation.json'
import bn from '@/locales/bn/translation.json'
import kn from '@/locales/kn/translation.json'
import es from '@/locales/es/translation.json'
import ja from '@/locales/ja/translation.json'

export const LANGUAGES = [
  { code: 'en', label: 'English',    native: 'English',     flag: '🇬🇧' },
  { code: 'hi', label: 'Hindi',      native: 'हिन्दी',        flag: '🇮🇳' },
  { code: 'mr', label: 'Marathi',    native: 'मराठी',         flag: '🇮🇳' },
  { code: 'ta', label: 'Tamil',      native: 'தமிழ்',          flag: '🇮🇳' },
  { code: 'te', label: 'Telugu',     native: 'తెలుగు',         flag: '🇮🇳' },
  { code: 'bn', label: 'Bengali',    native: 'বাংলা',          flag: '🇮🇳' },
  { code: 'kn', label: 'Kannada',    native: 'ಕನ್ನಡ',          flag: '🇮🇳' },
  { code: 'es', label: 'Spanish',    native: 'Español',     flag: '🇪🇸' },
  { code: 'ja', label: 'Japanese',   native: '日本語',          flag: '🇯🇵' },
]

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en, hi, mr, ta, te, bn, kn, es, ja },
    fallbackLng: 'en',
    defaultNS: 'translation',
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'hanasaku_lang',
    },
  })

export default i18n

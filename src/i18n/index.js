import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ru from './locales/ru.json'
import ky from './locales/ky.json'

const STORAGE_KEY = 'osh_bazaar_lang'

const saved = localStorage.getItem(STORAGE_KEY)

i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    ky: { translation: ky },
  },
  lng: saved === 'ky' || saved === 'ru' ? saved : 'ru',
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(STORAGE_KEY, lng)
  document.documentElement.lang = lng === 'ky' ? 'ky' : 'ru'
})

document.documentElement.lang = i18n.language === 'ky' ? 'ky' : 'ru'

export default i18n

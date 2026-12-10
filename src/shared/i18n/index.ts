import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import { languages, type Language } from '../site'
import ru from './ru.json'
import kk from './kk.json'
import en from './en.json'
import zh from './zh.json'

const catalogs = { ru, kk, en, zh } satisfies Record<Language, typeof ru>
const resources = Object.fromEntries(
  languages.map(language => [language, { translation: catalogs[language] }]),
)

export const i18n = i18next.createInstance()
void i18n.use(initReactI18next).init({
  resources,
  supportedLngs: languages,
  lng: 'ru',
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
})

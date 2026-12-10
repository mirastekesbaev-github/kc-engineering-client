export const brand = 'KCENGINEERING'

export const contacts = { phone: '+7 700 000 0000', whatsapp: '77000000000', email: 'info@example.com' }
export const phoneHref = `tel:${contacts.phone.replaceAll(' ', '')}`
export const whatsappHref = `https://wa.me/${contacts.whatsapp}`
export const emailHref = `mailto:${contacts.email}`
export const mapHref = 'https://2gis.kz/almaty?m=76.945465%2C43.238949%2F16'

export const languages = ['ru', 'kk', 'en', 'zh'] as const
export type Language = typeof languages[number]
export const languageNames = { ru: 'Русский', kk: 'Қазақша', en: 'English', zh: '简体中文' }
export const languageLabels = { ru: 'RU', kk: 'KZ', en: 'EN', zh: '中文' }

export const sectors = ['pipelines', 'power', 'facades', 'cooling'] as const
export type Sector = typeof sectors[number]
export const pages = ['products', 'projects', 'contacts', 'about'] as const
export type Page = typeof pages[number]
export type Section = Sector | Page | 'home'
export function route(language: Language, section: Section = 'home') {
  return section === 'home' ? `/${language}` : `/${language}/${section}`
}

export function pathLanguage(pathname: string) {
  return languages.find(language => language === pathname.split('/')[1])
}

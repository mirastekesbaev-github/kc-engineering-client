export const brand = 'KCENGINEERING'

export const contacts = { phone: '+7 707 737 21 07', email: 'kcengineering@info.kz' }
export const phoneHref = `tel:${contacts.phone.replaceAll(' ', '')}`
export const whatsappHref = `https://wa.me/${contacts.phone.replace(/\D/g, '')}`
export const emailHref = `mailto:${contacts.email}`
export const mapHref = 'https://2gis.kz/almaty?m=76.945465%2C43.238949%2F16'

export const languages = ['ru', 'kk', 'en', 'zh'] as const
export type Language = typeof languages[number]
export const languageNames = { ru: 'Русский', kk: 'Қазақша', en: 'English', zh: '简体中文' }
export const languageLabels = { ru: 'RU', kk: 'KZ', en: 'EN', zh: '中文' }

export const sectors = ['pipelines', 'power', 'facades', 'cooling'] as const
export type Sector = typeof sectors[number]
export const directions = [...sectors, 'cables', 'chemicals'] as const
export type Direction = typeof directions[number]
export const directionTitleKey = (direction: Direction) =>
  direction === 'cables' || direction === 'chemicals'
    ? `home.directions.${direction}.title`
    : `sectors.${direction}.title`
export const directionMedia: Record<Direction, string> = {
  pipelines: '/media/pipelines/cipp-scheme.svg',
  power: '/media/power/grid-scheme.svg',
  facades: '/media/facades/facade-scheme.svg',
  cooling: '/media/cooling/climate-scheme.svg',
  cables: '/media/cables/cable-scheme.svg',
  chemicals: '/media/chemicals/industry-scheme.svg',
}
export const pages = ['products', 'news', 'contacts', 'about'] as const
export const newsStories = ['tongsheng', 'longi'] as const
export type NewsStory = typeof newsStories[number]
export type Page = typeof pages[number]
export type Section = Direction | Page | 'home'
export function route(language: Language, section: Section = 'home') {
  return section === 'home' ? `/${language}` : `/${language}/${section}`
}

export function newsArticleRoute(language: Language, story: NewsStory) {
  return `${route(language, 'news')}/${story}`
}

export function pathLanguage(pathname: string) {
  return languages.find(language => language === pathname.split('/')[1])
}

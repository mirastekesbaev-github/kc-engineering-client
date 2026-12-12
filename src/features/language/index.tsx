import { NavLink, useLocation, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { languages, languageNames, languageLabels, newsArticleRoute, newsStories, pathLanguage, route, type Language, type Section } from '../../shared/site'
import { CheckIcon, Dropdown, GlobeIcon } from '../../shared/ui'
import styles from './language.module.css'

export function LanguageMenu({ language, section }: { language: Language; section?: Section }) {
  const { t } = useTranslation()

  return (
    <Dropdown
      label={<><GlobeIcon />{languageLabels[language]}</>}
      ariaLabel={`${t('nav.language')}: ${languageNames[language]}`}
      className={styles.menu}
      triggerClassName={styles.menuTrigger}
    >
      <LanguageOptions section={section} />
    </Dropdown>
  )
}

export function LanguageOptions({ section }: { section?: Section }) {
  const { pathname, hash, search } = useLocation()
  const { article } = useParams()
  const story = newsStories.find(name => name === article)

  return languages.map(option => (
    <NavLink
      key={option}
      to={{ pathname: story ? newsArticleRoute(option, story) : section ? route(option, section) : samePath(pathname, option), hash, search }}
      end
      lang={option}
      hrefLang={option}
      className={styles.option}
    >
      {({ isActive }) => (
        <>
          {languageNames[option]}
          <span aria-hidden="true">{languageLabels[option]}</span>
          {isActive && <CheckIcon />}
        </>
      )}
    </NavLink>
  ))
}

// Без раздела (страница 404) оставляем тот же адрес, меняя только языковой префикс.
function samePath(pathname: string, language: Language) {
  const [, ...parts] = pathname.split('/')
  const tail = (pathLanguage(pathname) ? parts.slice(1) : parts).filter(Boolean)
  return ['', language, ...tail].join('/')
}

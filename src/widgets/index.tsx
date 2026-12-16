import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { FeedbackButton, PhoneLink, WhatsAppLink } from '../features/contacts'
import { LanguageMenu, LanguageOptions } from '../features/language'
import {
  brand, contacts, directionTitleKey, emailHref, languageLabels, languageNames, phoneHref, route, directions, sectors, type Direction, type Language, type Section,
} from '../shared/site'
import {
  CheckIcon, CloseIcon, Container, Dropdown, MailIcon, MapPinIcon, MenuIcon, PhoneIcon, useExitAnimation,
} from '../shared/ui'
import { DirectionIcon } from './direction-icon'
import styles from './widgets.module.css'

export function directionName(t: TFunction, direction: Direction) {
  return (sectors as readonly string[]).includes(direction)
    ? t(`sectors.${direction}.name`)
    : t(`home.directions.${direction}.name`)
}

export { BlueprintBackdrop } from './blueprint-backdrop'
export { Consultation } from './consultation'
export { HeroVisit } from './hero-visit'

type NavigationProps = { language: Language; section: Section }

// Упрощённая шапка для служебных страниц (404): только логотип и язык, без фона поверх тёмной страницы.
export function MinimalHeader({ language }: { language: Language }) {
  return (
    <header className={`${styles.header} ${styles.bareHeader}`}>
      <Container className={`${styles.headerContent} ${styles.minimalHeader}`}>
        <Link to={route(language)} className={styles.brand}>{brand}</Link>
        <div className={styles.barLanguage}>
          <LanguageMenu language={language} />
        </div>
      </Container>
    </header>
  )
}

export function Header({ language, section }: NavigationProps) {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const directionsPanel = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const { visible: menuVisible, closing: menuClosing } = useExitAnimation(menuOpen, menu)
  const menuId = useId()
  const home = route(language)

  useEffect(() => {
    const element = header.current
    const desktopPanel = directionsPanel.current
    const tabletPanel = menu.current
    if (!element || !desktopPanel || !tabletPanel) return

    const updatePanelHeight = () => {
      element.style.setProperty('--directions-panel-height', `${desktopPanel.offsetHeight}px`)
      element.style.setProperty('--tablet-menu-height', `${tabletPanel.offsetHeight}px`)
    }
    const observer = new ResizeObserver(updatePanelHeight)
    observer.observe(desktopPanel)
    observer.observe(tabletPanel)
    updatePanelHeight()
    return () => observer.disconnect()
  }, [])

  return (
    <header
      ref={header}
      className={styles.header}
      onKeyDown={event => {
        if (event.key === 'Escape' && !(event.target as Element).closest('dialog')) setMenuOpen(false)
      }}
    >
      <Container className={styles.headerContent}>
        <Link to={home} className={styles.brand}>
          {brand}
        </Link>
        <div
          ref={menu}
          id={menuId}
          className={styles.menu}
          data-open={menuVisible}
          data-closing={menuClosing}
          inert={menuClosing}
          onClick={event => {
            if ((event.target as Element).closest('a')) setMenuOpen(false)
          }}
        >
          <nav className={styles.mainNav} aria-label={t('nav.main')}>
            <NavLink to={home} end>{t('nav.home')}</NavLink>
            <Dropdown
              label={t('nav.sectors')}
              className={styles.services}
              panelRef={directionsPanel}
              hoverMediaQuery="(min-width: 1440px) and (hover: hover) and (pointer: fine)"
            >
              {directions.map(direction => (
                <NavLink key={direction} to={route(language, direction)} className={styles.directionLink}>
                  <span className={styles.directionIcon}><DirectionIcon direction={direction} /></span>
                  <span className={styles.directionText}>
                    <strong>{directionName(t, direction)}</strong>
                    <span>{t(directionTitleKey(direction))}</span>
                  </span>
                </NavLink>
              ))}
            </Dropdown>
            <NavLink to={route(language, 'news')}>{t('nav.news')}</NavLink>
            <NavLink to={route(language, 'partners')}>{t('nav.partners')}</NavLink>
            <NavLink to={route(language, 'about')}>{t('nav.about')}</NavLink>
            <NavLink to={route(language, 'contacts')}>{t('nav.contacts')}</NavLink>
            <Dropdown
              label={<>{t('nav.language')}<span className={styles.languageCode}>{languageLabels[language]}</span></>}
              ariaLabel={`${t('nav.language')}: ${languageNames[language]}`}
              className={`${styles.services} ${styles.menuLanguage}`}
            >
              <LanguageOptions section={section} />
            </Dropdown>
          </nav>
          <div className={styles.contact}>
            <PhoneLink className={styles.phone} />
            <WhatsAppLink />
          </div>
          <FeedbackButton className={styles.menuAction} />
        </div>
        <div className={styles.headerActions}>
          <div className={styles.barWhatsapp}>
            <WhatsAppLink />
          </div>
          <FeedbackButton className={styles.barAction} iconOnly />
          <div className={styles.barLanguage}>
            <LanguageMenu language={language} section={section} />
          </div>
          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={t('nav.menu')}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>
    </header>
  )
}

const footerPages = ['news', 'partners', 'about', 'contacts'] as const

export function Footer({ language }: { language: Language }) {
  const { t } = useTranslation()
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.footerContent}>
          <div className={styles.footerAbout}>
            <Link to={route(language)} className={styles.brand}>© {brand}</Link>
            <p>{t('footer.description')}</p>
          </div>
          <nav className={styles.footerNav} aria-label={t('nav.sectors')}>
            <strong>{t('nav.sectors')}</strong>
            <ul>
              {directions.map(direction => (
                <li key={direction}><NavLink to={route(language, direction)}>{directionName(t, direction)}</NavLink></li>
              ))}
            </ul>
          </nav>
          <nav className={styles.footerNav} aria-label={t('footer.info')}>
            <strong>{t('footer.info')}</strong>
            <ul>
              {footerPages.map(page => (
                <li key={page}><NavLink to={route(language, page)}>{t(`nav.${page}`)}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className={styles.footerNav}>
            <strong>{t('nav.contacts')}</strong>
            <ul className={styles.footerContacts}>
              <li><MapPinIcon />{t('contacts.city')}</li>
              <li><PhoneIcon /><a href={phoneHref}>{contacts.phone}</a></li>
              <li><MailIcon /><a href={emailHref}>{contacts.email}</a></li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  )
}

const steps = ['request', 'survey', 'design', 'contract', 'installation', 'handover'] as const

export function Process() {
  const { t } = useTranslation()
  return (
    <section className={styles.process}>
      <Container>
        <div className={styles.processHeading}>
          <p className={styles.processEyebrow}>{t('process.eyebrow')}</p>
          <h2>{t('process.title')}</h2>
          <p>{t('process.description')}</p>
        </div>
        <ol>
          {steps.map((step, index) => (
            <li key={step}>
              <span className={styles.stepMarker} aria-hidden="true">
                {index === steps.length - 1 ? <CheckIcon /> : index + 1}
              </span>
              <h3>{t(`process.steps.${step}.title`)}</h3>
              <p>{t(`process.steps.${step}.text`)}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

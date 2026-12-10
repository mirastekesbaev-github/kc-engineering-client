import { useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router'
import { I18nextProvider } from 'react-i18next'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import '@fontsource-variable/inter'
import { AboutPage, ContactsPage, HomePage, StatusPage, SectorPage, UpcomingPage } from '../pages'
import { i18n } from '../shared/i18n'
import { brand, pages, pathLanguage, sectors, type Language, type Section, type Sector } from '../shared/site'
import { Footer, Header } from '../widgets'
import { SiteErrorBoundary } from './error-boundary'
import './global.css'

const lenis = new Lenis({ lerp: 0.09, autoRaf: true, anchors: true, allowNestedScroll: true, stopInertiaOnNavigate: true })

function SiteRoute() {
  const { section: sectionParam } = useParams()
  const { pathname } = useLocation()
  const language = pathLanguage(pathname)
  const sector = sectors.find(name => name === sectionParam)
  const section = pages.find(name => name === sectionParam) ?? sector ?? 'home'

  if (language && sectionParam === 'error') return <StatusPage language={language} kind="error" />
  if (!language || (sectionParam && section === 'home')) return <UnknownPage />
  return <Site language={language} section={section} sector={sector} />
}

function UnknownPage() {
  const { pathname } = useLocation()
  return <StatusPage language={pathLanguage(pathname) ?? 'ru'} kind="notFound" />
}

function Site({ language, section, sector }: { language: Language; section: Section; sector?: Sector }) {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    void i18n.changeLanguage(language)
    document.documentElement.lang = language
    const titleKey = sector ? `sectors.${sector}.title` : `${section}.title`
    document.title = `${i18n.t(titleKey, { lng: language })} | ${brand}`
  }, [language, section, sector])

  useLayoutEffect(() => {
    lenis.resize()
    if (hash) {
      const anchor = document.getElementById(hash.slice(1))
      if (anchor) {
        lenis.scrollTo(anchor)
        return
      }
    }
    lenis.scrollTo(0, { immediate: true, force: true })
  }, [pathname, hash])

  return (
    <>
      <Header language={language} section={section} />
      <main>
        {sector && <SectorPage sector={sector} language={language} />}
        {section === 'home' && <HomePage language={language} />}
        {section === 'about' && <AboutPage language={language} />}
        {section === 'contacts' && <ContactsPage language={language} />}
        {(section === 'products' || section === 'projects') && <UpcomingPage page={section} language={language} />}
      </main>
      <Footer language={language} />
    </>
  )
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing application root')

createRoot(root).render(
  <I18nextProvider i18n={i18n}>
    <BrowserRouter>
      <SiteErrorBoundary>
        <Routes>
          <Route path="/" element={<Navigate to="/ru" replace />} />
          <Route path="/error" element={<StatusPage language="ru" kind="error" />} />
          <Route path="/:language/:section?" element={<SiteRoute />} />
          <Route path="*" element={<UnknownPage />} />
        </Routes>
      </SiteErrorBoundary>
    </BrowserRouter>
  </I18nextProvider>,
)

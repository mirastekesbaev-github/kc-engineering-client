import { useTranslation } from 'react-i18next'
import type { Language } from '../shared/site'
import { VisitBanner } from './visit-banner'
import styles from './hero-visit.module.css'

export function HeroVisit({ language, onVisitApply }: { language: Language; onVisitApply: () => void }) {
  const { t } = useTranslation()
  return (
    <section className={styles.visit} aria-label={t('home.visit.title')}>
      <img
        src="/content/home/visit-delegation.webp"
        alt=""
        width="1280"
        height="720"
        draggable={false}
        fetchPriority="high"
      />
      <VisitBanner language={language} onApply={onVisitApply} />
    </section>
  )
}

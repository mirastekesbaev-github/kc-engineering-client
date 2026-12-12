import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import type { Language } from '../shared/site'
import { ArrowRightIcon, BedIcon, FactoryIcon, PlaneIcon, UserCheckIcon } from '../shared/ui'
import { CalendarIcon, HandshakeIcon, TransferIcon, VisitFlags } from './visit-graphics'
import styles from './visit-banner.module.css'

function MealsIcon() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4v5a3 3 0 0 0 6 0V4M7 4v16m12 0V4c-3 1.4-4 4.2-4 8v1h4" /></svg>
}

const itinerary = [
  { key: 'flight', Icon: PlaneIcon },
  { key: 'transfer', Icon: TransferIcon },
  { key: 'hotel', Icon: BedIcon },
  { key: 'meals', Icon: MealsIcon },
  { key: 'factory', Icon: FactoryIcon },
  { key: 'meetings', Icon: UserCheckIcon },
] as const

const stagger = (index: number) => ({ '--i': index }) as CSSProperties

const sparkles = [[58, 6], [71, 12], [84, 5], [66, 20], [92, 16], [77, 24]] as const

function Decor() {
  return (
    <div className={styles.decor} aria-hidden="true">
      {sparkles.map(([x, y], index) => (
        <i key={index} style={{ left: `${x}%`, top: `${y}%`, '--i': index } as CSSProperties} />
      ))}
      <svg className={styles.waves} viewBox="0 0 600 120" preserveAspectRatio="none">
        <path d="M-20 100C120 40 260 120 380 70S560 20 620 50" />
        <path d="M-20 112C140 60 280 128 400 86S560 44 620 70" />
        <path d="M-20 92C100 50 240 100 360 60S540 6 620 30" />
      </svg>
    </div>
  )
}

export function VisitBanner({ onApply }: { language: Language; onApply: () => void }) {
  const { t } = useTranslation()

  return (
    <div className={styles.banner}>
      <Decor />
      <a className={styles.cover} href="#visits" aria-label={t('home.visit.more')} />
      <div className={styles.brand}>
        <VisitFlags className={styles.flags} />
        <p><strong>KZ–CHINA ENGINEERING</strong><span>{t('home.visit.banner.consortium')}</span></p>
      </div>

      <div className={styles.intro}>
        <h2>
          <span className={styles.titleLead}>{t('home.visit.banner.titleLead')}</span>{' '}
          <span className={styles.titleAccent}>{t('home.visit.banner.titleAccent')}</span>
        </h2>
        <p>{t('home.visit.banner.subtitle')}</p>
        <span className={styles.plane} aria-hidden="true"><img src="/content/home/visit-plane-jet.webp" alt="" width="760" height="357" /></span>
      </div>

      <strong className={styles.expenses}>
        <HandshakeIcon className={styles.expenseIcon} />
        <span className={styles.expenseText}>
          <span className={styles.expenseLead}>{t('home.visit.banner.expensesLead')}</span>{' '}
          <span className={styles.expenseAccent}>{t('home.visit.banner.expensesAccent')}</span>
        </span>
        <i className={styles.expenseStar} aria-hidden="true" />
        <i className={styles.expenseStar} aria-hidden="true" />
        <i className={styles.expenseStar} aria-hidden="true" />
      </strong>

      <ul className={styles.itinerary} aria-label={t('home.visit.programmeTitle')}>
        {itinerary.map(({ key, Icon }, index) => (
          <li key={key} style={stagger(index)}><Icon /><span>{t(`home.visit.banner.${key}`)}</span></li>
        ))}
      </ul>

      <div className={styles.footer}>
        <div className={styles.summary}>
          <p>{t('home.visit.intro')}</p>
        </div>
        <button className={styles.apply} type="button" onClick={onApply}>
          <CalendarIcon />
          <span>{t('home.visit.applyShort')}</span>
          <ArrowRightIcon />
        </button>
      </div>
    </div>
  )
}

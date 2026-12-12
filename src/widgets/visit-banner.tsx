import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import type { Language } from '../shared/site'
import { ArrowRightIcon, BedIcon, FactoryIcon, PlaneIcon, UserCheckIcon } from '../shared/ui'
import styles from './visit-banner.module.css'

function TransferIcon() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 10 2-5h12l2 5m-16 0h16a1 1 0 0 1 1 1v6H3v-6a1 1 0 0 1 1-1Zm1 7v2m14-2v2M6 13h2m8 0h2" /></svg>
}

function MealsIcon() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4v5a3 3 0 0 0 6 0V4M7 4v16m12 0V4c-3 1.4-4 4.2-4 8v1h4" /></svg>
}

function CalendarIcon() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2m3 0h1M7 17h2m3 0h2" /></svg>
}

const itinerary = [
  { key: 'flight', Icon: PlaneIcon },
  { key: 'transfer', Icon: TransferIcon },
  { key: 'hotel', Icon: BedIcon },
  { key: 'meals', Icon: MealsIcon },
  { key: 'factory', Icon: FactoryIcon },
  { key: 'meetings', Icon: UserCheckIcon },
] as const

function Flags() {
  return (
    <span className={styles.flags} aria-hidden="true">
      <img src="/media/home/visit-flag-kz.webp" alt="" width="144" height="82" />
      <img src="/media/home/visit-flag-cn.avif" alt="" width="740" height="390" />
    </span>
  )
}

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
        <Flags />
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
        <svg className={styles.expenseIcon} viewBox="0 0 32 32" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m2 13 5-7 5 3-5 8-5-4Zm28 0-5-7-5 3 5 8 5-4ZM11 9l4 1 3-1 4 3m-2 1-4 3a2 2 0 0 1-3-2l3-4m5 3 5 5a2 2 0 0 1-2 3l-2-2m-1 0 2 2a2 2 0 0 1-2 3l-2-2m0 1 1 1a2 2 0 0 1-3 2l-2-2m-7-8 2 2m0 0 2-1a2 2 0 0 1 2 3l-2 1a2 2 0 0 1-2-3Zm3 3 2-1a2 2 0 0 1 2 3l-2 1a2 2 0 0 1-2-3Z" />
        </svg>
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
          <span>{t('home.visit.banner.apply')}</span>
          <ArrowRightIcon />
        </button>
      </div>
    </div>
  )
}

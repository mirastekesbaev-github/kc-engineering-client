import { useTranslation } from 'react-i18next'
import { FeedbackForm } from '../features/contacts'
import { Container, FactoryIcon, ScaleIcon, UserCheckIcon } from '../shared/ui'
import styles from './consultation.module.css'

const points = [
  { key: 'survey', Icon: UserCheckIcon },
  { key: 'equipment', Icon: FactoryIcon },
  { key: 'estimate', Icon: ScaleIcon },
] as const

export function Consultation() {
  const { t } = useTranslation()
  return (
    <section className={styles.consultation}>
      <Container className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{t('consultation.eyebrow')}</p>
          <h2>
            {t('consultation.titleStart')}
            <span>{t('consultation.titleAccent')}</span>
          </h2>
          <p>{t('consultation.description')}</p>
          <ul>
            {points.map(({ key, Icon }) => (
              <li key={key}>
                <span className={styles.pointIcon} aria-hidden="true"><Icon /></span>
                {t(`consultation.points.${key}`)}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.card} role="region" aria-label={t('consultation.formTitle')}>
          <FeedbackForm variant="compact" />
        </div>
      </Container>
    </section>
  )
}

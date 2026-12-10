import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { FeedbackForm } from '../features/contacts'
import { CheckIcon, Container } from '../shared/ui'
import styles from './consultation.module.css'

const points = ['equipment', 'survey', 'estimate'] as const

export function Consultation() {
  const { t } = useTranslation()
  const formTitle = useId()
  return (
    <section className={styles.consultation}>
      <Container className={styles.layout}>
        <div className={styles.intro}>
          <h2>
            {t('consultation.titleStart')}
            <span>{t('consultation.titleAccent')}</span>
          </h2>
          <p>{t('consultation.description')}</p>
          <ul>
            {points.map(point => (
              <li key={point}>
                <span className={styles.check} aria-hidden="true"><CheckIcon /></span>
                {t(`consultation.points.${point}`)}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.card} role="region" aria-labelledby={formTitle}>
          <h3 id={formTitle}>{t('consultation.formTitle')}</h3>
          <FeedbackForm variant="compact" />
        </div>
      </Container>
    </section>
  )
}

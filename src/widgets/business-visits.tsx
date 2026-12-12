import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import formStyles from '../features/contacts/contacts.module.css'
import { usePhoneField } from '../features/contacts/use-phone-field'
import {
  ArrowRightIcon, BedIcon, Container, FactoryIcon, LanguagesIcon, Modal,
  PlaneIcon, PrimaryButton, TextField, UserCheckIcon,
} from '../shared/ui'
import { directions, route, sectors, type Direction, type Language } from '../shared/site'
import { DirectionCardMedia } from '../shared/ui/direction-card-media'
import { CalendarIcon, HandshakeIcon, TransferIcon, VisitFlags } from './visit-graphics'
import styles from './business-visits.module.css'

const programme = [
  { key: 'flight', Icon: PlaneIcon },
  { key: 'transfer', Icon: TransferIcon },
  { key: 'stay', Icon: BedIcon },
  { key: 'factory', Icon: FactoryIcon },
  { key: 'meetings', Icon: UserCheckIcon },
  { key: 'interpreter', Icon: LanguagesIcon },
] as const

const fields = [
  { key: 'name', autoComplete: 'given-name', required: true },
  { key: 'phone', autoComplete: 'tel', required: true },
  { key: 'organization', autoComplete: 'organization', required: true },
  { key: 'role', autoComplete: 'organization-title', required: false },
] as const

function VisitApplicationForm() {
  const { t } = useTranslation()
  const [values, setValues] = useState({ organization: '', name: '', role: '' })
  const [validated, setValidated] = useState(false)
  const phone = usePhoneField()
  const required = t('feedback.required')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setValidated(true)
    const invalid = fields.find(field =>
      field.required && (field.key === 'phone' ? phone.error : !values[field.key].trim()),
    )?.key
    if (invalid) {
      const input = event.currentTarget.elements.namedItem(invalid)
      if (input instanceof HTMLInputElement) input.focus()
    }
  }

  return (
    <form className={formStyles.form} noValidate onSubmit={submit}>
      <p className={formStyles.description}>{t('home.visit.form.description')}</p>
      {fields.map(({ key, autoComplete, required: isRequired }) => key === 'phone' ? (
        <TextField
          key={key}
          label={t('home.visit.form.phone')}
          {...phone.inputProps}
          required={isRequired}
          error={validated ? phone.error : undefined}
        />
      ) : (
        <TextField
          key={key}
          name={key}
          label={t(`home.visit.form.${key}`)}
          autoComplete={autoComplete}
          required={isRequired}
          maxLength={120}
          value={values[key]}
          onChange={event => setValues({ ...values, [key]: event.currentTarget.value })}
          error={validated && isRequired && !values[key].trim() ? required : undefined}
        />
      ))}
      <div className={formStyles.formActions}>
        <PrimaryButton type="submit">{t('home.visit.form.submit')}</PrimaryButton>
      </div>
    </form>
  )
}

function directionName(t: (key: string) => string, direction: Direction) {
  return (sectors as readonly string[]).includes(direction)
    ? t(`sectors.${direction}.name`)
    : t(`home.directions.${direction}.name`)
}

export function BusinessVisits({ language, open, onOpenChange }: {
  language: Language
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { t } = useTranslation()
  const titleId = useId()

  return (
    <section id="visits" className={styles.section} aria-labelledby={titleId}>
      <Container className={styles.content}>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <div className={styles.brand}>
              <VisitFlags className={styles.flags} />
              <p className={styles.eyebrow}>{t('home.visit.eyebrow')}</p>
            </div>
            <h2 id={titleId}>{t('home.visit.title')}</h2>
            <p className={styles.description}>{t('home.visit.intro')}</p>
            <div className={styles.expenses}>
              <HandshakeIcon />
              <strong>{t('home.visit.expenses')}</strong>
            </div>
            <div className={styles.conditions}>
              <p>{t('home.visit.confirm')}</p>
              <p>{t('home.visit.conditions')}</p>
            </div>
            <button className={styles.apply} type="button" onClick={() => onOpenChange(true)}>
              <CalendarIcon />
              <span>{t('home.visit.applyShort')}</span>
              <ArrowRightIcon />
            </button>
          </div>

          <div className={styles.programme}>
            <img src="/content/home/visit-delegation.webp" alt="" width="1280" height="720" loading="lazy" />
            <h3>{t('home.visit.programmeTitle')}</h3>
            <ol>
              {programme.map(({ key, Icon }) => (
                <li key={key}>
                  <span className={styles.routeIcon} aria-hidden="true"><Icon /></span>
                  <span>{t(key === 'meetings' ? 'home.visit.banner.meetings' : `home.visit.programme.${key}`)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={styles.plants}>
          <h3>{t('home.visit.plantsTitle')}</h3>
          <p>{t('home.visit.plantsText')}</p>
          <ul>
            {directions.map(direction => (
              <li key={direction}>
                <Link to={route(language, direction)}>
                  <DirectionCardMedia direction={direction} size="mini" />
                  <span>{direction === 'cooling' ? t('sectors.cooling.cardTitle') : directionName(t, direction)}</span>
                  <ArrowRightIcon />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.steps}>
          <h3>{t('home.visit.stepsTitle')}</h3>
          <ol>
            {(t('home.visit.steps', { returnObjects: true }) as { title: string; text: string }[]).map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      <Modal
        open={open}
        onClose={() => onOpenChange(false)}
        title={t('home.visit.form.title')}
        closeLabel={t('feedback.close')}
      >
        <VisitApplicationForm />
      </Modal>
    </section>
  )
}

import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { usePhoneField } from '../features/contacts/use-phone-field'
import { newsArticleRoute, type Language } from '../shared/site'
import {
  ArrowRightIcon, CameraIcon, Card, CheckIcon, Container, FlameIcon, PrimaryButton, SelectField, SunIcon, TextArea, TextField,
} from '../shared/ui'
import styles from './pipelines.module.css'

const technologies = [
  { key: 'diagnostics', Icon: CameraIcon },
  { key: 'cipp', Icon: FlameIcon },
  { key: 'uv', Icon: SunIcon },
] as const

const purposes = ['unknown', 'water', 'sewer', 'industrial', 'other'] as const
const diameters = ['unknown', 'upTo300', 'dn300', 'dn500', 'over1000'] as const
const requiredFields = ['name', 'phone', 'organization'] as const

function Technologies() {
  const { t } = useTranslation()
  const titleId = useId()
  return (
    <section className={styles.technologies} aria-labelledby={titleId}>
      <Container>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>{t('pipeline.technologies.eyebrow')}</p>
          <h2 id={titleId}>{t('pipeline.technologies.title')}</h2>
          <p>{t('pipeline.technologies.description')}</p>
        </div>
        <div className={styles.technologyGrid}>
          {technologies.map(({ key, Icon }) => (
            <Card key={key} className={styles.technology}>
              <span className={styles.technologyIcon} aria-hidden="true"><Icon /></span>
              <h3>{t(`pipeline.technologies.items.${key}.title`)}</h3>
              <p>{t(`pipeline.technologies.items.${key}.text`)}</p>
              <p className={styles.fit}>
                <strong>{t('pipeline.technologies.fitLabel')}</strong>
                {t(`pipeline.technologies.items.${key}.fit`)}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Stages() {
  const { t } = useTranslation()
  const titleId = useId()
  const stages = t('pipeline.stages.items', { returnObjects: true }) as { title: string; text: string }[]
  return (
    <section className={styles.stages} aria-labelledby={titleId}>
      <Container>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>{t('pipeline.stages.eyebrow')}</p>
          <h2 id={titleId}>{t('pipeline.stages.title')}</h2>
        </div>
        <ol className={styles.stageList}>
          {stages.map((stage, index) => (
            <li key={stage.title}>
              <span className={styles.stageNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

function Partner({ language }: { language: Language }) {
  const { t } = useTranslation()
  return (
    <section className={styles.partner}>
      <Container>
        <Card className={styles.partnerCard}>
          <span className={styles.partnerLogo}>
            <img src="/media/news/tongsheng.png" alt="Tongsheng" loading="lazy" />
          </span>
          <div>
            <p className={styles.eyebrow}>{t('pipeline.partner.eyebrow')}</p>
            <h2>{t('pipeline.partner.title')}</h2>
            <p>{t('pipeline.partner.text')}</p>
            <Link className={styles.partnerLink} to={newsArticleRoute(language, 'tongsheng')}>
              {t('pipeline.partner.link')} <ArrowRightIcon />
            </Link>
          </div>
        </Card>
      </Container>
    </section>
  )
}

function AssessmentForm() {
  const { t } = useTranslation()
  const phone = usePhoneField()
  const [values, setValues] = useState({ name: '', organization: '', length: '' })
  const [validated, setValidated] = useState(false)
  const required = t('feedback.required')
  const errors = {
    name: values.name.trim() ? undefined : required,
    phone: phone.error,
    organization: values.organization.trim() ? undefined : required,
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setValidated(true)
    const invalid = requiredFields.find(field => errors[field])
    if (!invalid) return
    const input = event.currentTarget.elements.namedItem(invalid)
    if (input instanceof HTMLInputElement) input.focus()
  }

  const field = (key: 'name' | 'organization', autoComplete: string) => (
    <TextField
      label={t(`pipeline.assessment.form.${key}`)}
      name={key}
      autoComplete={autoComplete}
      maxLength={120}
      value={values[key]}
      onChange={event => setValues({ ...values, [key]: event.currentTarget.value })}
      error={validated ? errors[key] : undefined}
    />
  )

  return (
    <form className={styles.form} noValidate onSubmit={submit}>
      {field('name', 'given-name')}
      <TextField
        label={t('pipeline.assessment.form.phone')}
        {...phone.inputProps}
        error={validated ? phone.error : undefined}
      />
      <div className={styles.wide}>{field('organization', 'organization')}</div>
      <SelectField
        label={t('pipeline.assessment.form.purpose')}
        name="purpose"
        options={purposes.map(value => ({ value, label: t(`pipeline.assessment.form.purposeOptions.${value}`) }))}
      />
      <SelectField
        label={t('pipeline.assessment.form.diameter')}
        name="diameter"
        options={diameters.map(value => ({ value, label: t(`pipeline.assessment.form.diameterOptions.${value}`) }))}
      />
      <TextField
        label={t('pipeline.assessment.form.length')}
        name="length"
        inputMode="numeric"
        placeholder={t('pipeline.assessment.form.lengthPlaceholder')}
        value={values.length}
        onChange={event => setValues({ ...values, length: event.currentTarget.value.replace(/\D/g, '').slice(0, 7) })}
      />
      <div className={styles.wide}>
        <TextArea
          label={t('pipeline.assessment.form.comment')}
          name="comment"
          rows={3}
          maxLength={1000}
          placeholder={t('pipeline.assessment.form.commentPlaceholder')}
        />
      </div>
      <PrimaryButton type="submit" className={styles.wide}>{t('pipeline.assessment.form.submit')}</PrimaryButton>
      <p className={`${styles.wide} ${styles.note}`}>{t('pipeline.assessment.form.note')}</p>
    </form>
  )
}

function Assessment() {
  const { t } = useTranslation()
  const titleId = useId()
  const formTitleId = useId()
  return (
    <section id="estimate" className={styles.assessment} aria-labelledby={titleId}>
      <Container className={styles.assessmentLayout}>
        <div className={styles.assessmentIntro}>
          <p className={styles.eyebrow}>{t('pipeline.assessment.eyebrow')}</p>
          <h2 id={titleId}>{t('pipeline.assessment.title')}</h2>
          <p>{t('pipeline.assessment.description')}</p>
          <h3>{t('pipeline.assessment.needTitle')}</h3>
          <ul className={styles.needs}>
            {(t('pipeline.assessment.need', { returnObjects: true }) as string[]).map(item => (
              <li key={item}><span aria-hidden="true"><CheckIcon /></span>{item}</li>
            ))}
          </ul>
          <p className={styles.hint}>{t('pipeline.assessment.hint')}</p>
        </div>
        <Card className={styles.formCard} aria-labelledby={formTitleId}>
          <h3 id={formTitleId}>{t('pipeline.assessment.form.title')}</h3>
          <AssessmentForm />
        </Card>
      </Container>
    </section>
  )
}

export function PipelineSections({ language }: { language: Language }) {
  return (
    <>
      <Technologies />
      <Stages />
      <Partner language={language} />
      <Assessment />
    </>
  )
}

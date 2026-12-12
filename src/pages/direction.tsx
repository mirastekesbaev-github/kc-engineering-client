import { useId, useState, type ComponentType, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Calculator } from '../features/calculators'
import { usePhoneField } from '../features/contacts/use-phone-field'
import { newsArticleRoute, sectors, type Direction, type Language, type NewsStory, type Sector } from '../shared/site'
import {
  ArrowRightIcon, CameraIcon, Card, CheckIcon, Container, FactoryIcon, FlameIcon, LayersIcon, LightbulbIcon, PrimaryButton, RouteIcon, SelectField,
  ShieldCheckIcon, SunIcon, TextArea, TextField,
} from '../shared/ui'
import styles from './direction.module.css'

type DirectionPage = {
  prefix: string
  image: string
  technologies: readonly { key: string; Icon: ComponentType }[]
  selects: readonly { name: string; options: readonly string[] }[]
  partner?: { logo: string; name: string; article: NewsStory }
}

export const directionPages: Partial<Record<Direction, DirectionPage>> = {
  pipelines: {
    prefix: 'pipeline',
    image: '/media/pipelines/cipp-scheme.svg',
    technologies: [
      { key: 'diagnostics', Icon: CameraIcon },
      { key: 'cipp', Icon: FlameIcon },
      { key: 'uv', Icon: SunIcon },
    ],
    selects: [
      { name: 'purpose', options: ['unknown', 'water', 'sewer', 'industrial', 'other'] },
      { name: 'diameter', options: ['unknown', 'upTo300', 'dn300', 'dn500', 'over1000'] },
    ],
    partner: { logo: '/media/news/tongsheng.png', name: 'Tongsheng', article: 'tongsheng' },
  },
  power: {
    prefix: 'power',
    image: '/media/power/grid-scheme.svg',
    technologies: [
      { key: 'design', Icon: LayersIcon },
      { key: 'supply', Icon: FactoryIcon },
      { key: 'build', Icon: ShieldCheckIcon },
      { key: 'solar', Icon: SunIcon },
    ],
    selects: [
      { name: 'object', options: ['unknown', 'substation', 'overhead', 'cable', 'distribution', 'solar', 'other'] },
      { name: 'voltage', options: ['unknown', 'low', 'medium', 'high', 'extra'] },
    ],
    partner: { logo: '/media/news/longi.svg', name: 'LONGi', article: 'longi' },
  },
  facades: {
    prefix: 'facade',
    image: '/media/facades/facade-scheme.svg',
    technologies: [
      { key: 'survey', Icon: LightbulbIcon },
      { key: 'panels', Icon: FactoryIcon },
      { key: 'install', Icon: LayersIcon },
    ],
    selects: [
      { name: 'building', options: ['unknown', 'residential', 'public', 'commercial', 'industrial', 'other'] },
      { name: 'material', options: ['unknown', 'composite', 'porcelain', 'stone', 'plaster'] },
    ],
  },
  cooling: {
    prefix: 'cooling',
    image: '/media/cooling/climate-scheme.svg',
    technologies: [
      { key: 'split', Icon: SunIcon },
      { key: 'vrf', Icon: LayersIcon },
      { key: 'chiller', Icon: FactoryIcon },
    ],
    selects: [
      { name: 'building', options: ['unknown', 'apartment', 'office', 'retail', 'industrial', 'public'] },
      { name: 'system', options: ['unknown', 'split', 'vrf', 'chiller', 'ventilation'] },
    ],
  },
  cables: {
    prefix: 'cables',
    image: '/media/cables/cable-scheme.svg',
    technologies: [
      { key: 'selection', Icon: LayersIcon },
      { key: 'production', Icon: FactoryIcon },
      { key: 'supply', Icon: RouteIcon },
    ],
    selects: [
      { name: 'cable', options: ['unknown', 'power', 'control', 'overhead', 'telecom', 'other'] },
      { name: 'request', options: ['unknown', 'supply', 'selection', 'production'] },
    ],
  },
  chemicals: {
    prefix: 'chemicals',
    image: '/media/chemicals/industry-scheme.svg',
    technologies: [
      { key: 'audit', Icon: LightbulbIcon },
      { key: 'materials', Icon: FlameIcon },
      { key: 'equipment', Icon: FactoryIcon },
    ],
    selects: [
      { name: 'industry', options: ['unknown', 'mining', 'energy', 'oil', 'food', 'utilities', 'other'] },
      { name: 'request', options: ['unknown', 'audit', 'materials', 'equipment'] },
    ],
  },
}

function isSector(direction: Direction): direction is Sector {
  return (sectors as readonly Direction[]).includes(direction)
}

const requiredFields = ['name', 'phone', 'organization'] as const

function Technologies({ page }: { page: DirectionPage }) {
  const { t } = useTranslation()
  const titleId = useId()
  const key = `${page.prefix}.technologies`
  return (
    <section className={styles.technologies} aria-labelledby={titleId}>
      <Container>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>{t(`${key}.eyebrow`)}</p>
          <h2 id={titleId}>{t(`${key}.title`)}</h2>
          <p>{t(`${key}.description`)}</p>
        </div>
        <div className={styles.technologyGrid}>
          {page.technologies.map(({ key: item, Icon }) => (
            <Card key={item} className={styles.technology}>
              <span className={styles.technologyIcon} aria-hidden="true"><Icon /></span>
              <h3>{t(`${key}.items.${item}.title`)}</h3>
              <p>{t(`${key}.items.${item}.text`)}</p>
              <p className={styles.fit}>
                <strong>{t(`${key}.fitLabel`)}</strong>
                {t(`${key}.items.${item}.fit`)}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Stages({ page }: { page: DirectionPage }) {
  const { t } = useTranslation()
  const titleId = useId()
  const stages = t(`${page.prefix}.stages.items`, { returnObjects: true }) as { title: string; text: string }[]
  return (
    <section className={styles.stages} aria-labelledby={titleId}>
      <Container>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>{t(`${page.prefix}.stages.eyebrow`)}</p>
          <h2 id={titleId}>{t(`${page.prefix}.stages.title`)}</h2>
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

function Partner({ page, language }: { page: DirectionPage; language: Language }) {
  const { t } = useTranslation()
  if (!page.partner) return null
  return (
    <section className={styles.partner}>
      <Container>
        <Card className={styles.partnerCard}>
          <span className={styles.partnerLogo}>
            <img src={page.partner.logo} alt={page.partner.name} loading="lazy" />
          </span>
          <div>
            <p className={styles.eyebrow}>{t(`${page.prefix}.partner.eyebrow`)}</p>
            <h2>{t(`${page.prefix}.partner.title`)}</h2>
            <p>{t(`${page.prefix}.partner.text`)}</p>
            <Link className={styles.partnerLink} to={newsArticleRoute(language, page.partner.article)}>
              {t(`${page.prefix}.partner.link`)} <ArrowRightIcon />
            </Link>
          </div>
        </Card>
      </Container>
    </section>
  )
}

function AssessmentForm({ page }: { page: DirectionPage }) {
  const { t } = useTranslation()
  const form = `${page.prefix}.assessment.form`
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
      label={t(`${form}.${key}`)}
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
        label={t(`${form}.phone`)}
        {...phone.inputProps}
        error={validated ? phone.error : undefined}
      />
      <div className={styles.wide}>{field('organization', 'organization')}</div>
      {page.selects.map(select => (
        <SelectField
          key={select.name}
          className={styles.wide}
          label={t(`${form}.${select.name}`)}
          name={select.name}
          options={select.options.map(value => ({ value, label: t(`${form}.${select.name}Options.${value}`) }))}
        />
      ))}
      <TextField
        label={t(`${form}.length`)}
        name="length"
        inputMode="numeric"
        placeholder={t(`${form}.lengthPlaceholder`)}
        value={values.length}
        onChange={event => setValues({ ...values, length: event.currentTarget.value.replace(/\D/g, '').slice(0, 7) })}
      />
      <div className={styles.wide}>
        <TextArea
          label={t(`${form}.comment`)}
          name="comment"
          rows={3}
          maxLength={1000}
          placeholder={t(`${form}.commentPlaceholder`)}
        />
      </div>
      <PrimaryButton type="submit" className={styles.wide}>{t(`${form}.submit`)}</PrimaryButton>
      <p className={`${styles.wide} ${styles.note}`}>{t(`${form}.note`)}</p>
    </form>
  )
}

function Assessment({ page }: { page: DirectionPage }) {
  const { t } = useTranslation()
  const titleId = useId()
  const formTitleId = useId()
  const key = `${page.prefix}.assessment`
  return (
    <section id="assessment" className={styles.assessment} aria-labelledby={titleId}>
      <Container className={styles.assessmentLayout}>
        <div className={styles.assessmentIntro}>
          <p className={styles.eyebrow}>{t(`${key}.eyebrow`)}</p>
          <h2 id={titleId}>{t(`${key}.title`)}</h2>
          <p>{t(`${key}.description`)}</p>
          <h3>{t(`${key}.needTitle`)}</h3>
          <ul className={styles.needs}>
            {(t(`${key}.need`, { returnObjects: true }) as string[]).map(item => (
              <li key={item}><span aria-hidden="true"><CheckIcon /></span>{item}</li>
            ))}
          </ul>
          <p className={styles.hint}>{t(`${key}.hint`)}</p>
        </div>
        <Card className={styles.formCard} aria-labelledby={formTitleId}>
          <h3 id={formTitleId}>{t(`${key}.form.title`)}</h3>
          <AssessmentForm page={page} />
        </Card>
      </Container>
    </section>
  )
}

export function DirectionHeroImage({ page }: { page: DirectionPage }) {
  return <img className={styles.heroImage} src={page.image} alt="" width="1280" height="800" fetchPriority="high" />
}

export function DirectionSections({ direction, page, language }: { direction: Direction; page: DirectionPage; language: Language }) {
  return (
    <>
      <Technologies page={page} />
      <Stages page={page} />
      <Partner page={page} language={language} />
      {isSector(direction) && <Calculator sector={direction} language={language} />}
      <Assessment page={page} />
    </>
  )
}

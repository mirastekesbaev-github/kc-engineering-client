import { useEffect, useId, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Calculator } from '../features/calculators'
import { usePhoneField } from '../features/contacts/use-phone-field'
import { newsArticleRoute, sectors, type Direction, type Language, type NewsStory, type Sector } from '../shared/site'
import {
  ArrowRightIcon, CameraIcon, Card, CheckIcon, ChevronRightIcon, Container, FactoryIcon, FlameIcon, LayersIcon, LightbulbIcon, PauseIcon, PlayIcon, PrimaryButton, RouteIcon, SelectField,
  ShieldCheckIcon, SunIcon, TextArea, TextField, UserCheckIcon, WindIcon, BatteryIcon, LeafIcon,
} from '../shared/ui'
import { ConsortiumBrand } from '../widgets/visit-graphics'
import styles from './direction.module.css'

type DirectionPage = {
  prefix: string
  images: readonly string[]
  wideGallery?: boolean
  slideDuration?: number
  imageLabels?: readonly string[]
  imageCaptions?: readonly { title: string; lines: readonly { key: string; Icon: ComponentType }[] }[]
  technologies: readonly { key: string; Icon: ComponentType }[]
  selects: readonly { name: string; options: readonly string[] }[]
  partner?: { logo: string; name: string; article: NewsStory }
}

const showPowerCarousel = false

export const directionPages: Partial<Record<Direction, DirectionPage>> = {
  pipelines: {
    prefix: 'pipeline',
    images: ['/content/pipelines/cipp-infographic.webp', '/content/pipelines/cipp-social.webp'],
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
    images: showPowerCarousel ? [
      '/media/power/power-slide-grid.webp',
      '/media/power/power-slide-renewables.webp',
      '/media/power/power-slide-storage.webp',
      '/media/power/power-slide-services.webp',
    ] : ['/content/power/grid-infographic.webp'],
    wideGallery: showPowerCarousel,
    slideDuration: 3000,
    imageLabels: ['gallery.power.grid', 'gallery.power.renewables', 'gallery.power.storage', 'gallery.power.services'],
    imageCaptions: [
      {
        title: 'power.highlights.benefits.0.title',
        lines: [
          { key: 'power.highlights.benefits.0.text', Icon: RouteIcon },
          { key: 'power.highlights.groups.1.items.0', Icon: ShieldCheckIcon },
        ],
      },
      {
        title: 'gallery.power.renewableTitle',
        lines: [
          { key: 'power.highlights.benefits.1.text', Icon: WindIcon },
          { key: 'power.highlights.benefits.2.text', Icon: SunIcon },
          { key: 'gallery.power.renewableOutcome', Icon: LeafIcon },
        ],
      },
      {
        title: 'gallery.power.storageTitle',
        lines: [
          { key: 'power.highlights.benefits.3.text', Icon: BatteryIcon },
          { key: 'power.highlights.groups.1.items.1', Icon: LightbulbIcon },
        ],
      },
      {
        title: 'power.highlights.groups.0.title',
        lines: [
          { key: 'power.highlights.groups.0.items.0', Icon: LayersIcon },
          { key: 'power.highlights.groups.0.items.1', Icon: FactoryIcon },
          { key: 'power.highlights.groups.0.items.2', Icon: RouteIcon },
          { key: 'power.highlights.groups.0.items.3', Icon: ShieldCheckIcon },
          { key: 'power.highlights.groups.0.items.4', Icon: UserCheckIcon },
          { key: 'power.highlights.groups.1.items.2', Icon: LeafIcon },
        ],
      },
    ],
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
    images: ['/content/facades/facade-infographic.webp'],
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
    images: ['/content/cooling/climate-infographic.webp'],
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
    images: ['/content/cables/cable-infographic.webp'],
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

type Highlights = {
  eyebrow: string
  title: string
  description: string
  benefits: { value?: string; title: string; text: string }[]
  groups: { title: string; items: string[] }[]
}

function Highlights({ page }: { page: DirectionPage }) {
  const { t } = useTranslation()
  const titleId = useId()
  const content = t(`${page.prefix}.highlights`, { returnObjects: true }) as Highlights | string
  if (typeof content === 'string') return null
  return (
    <section className={styles.highlights} aria-labelledby={titleId}>
      <Container>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h2 id={titleId}>{content.title}</h2>
          <p>{content.description}</p>
        </div>
        <ul className={styles.benefitGrid}>
          {content.benefits.map(benefit => (
            <li key={benefit.title}>
              <Card className={styles.benefit}>
                {benefit.value && <strong className={styles.benefitValue}>{benefit.value}</strong>}
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </Card>
            </li>
          ))}
        </ul>
        <div className={styles.highlightGroups}>
          {content.groups.map(group => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul className={styles.checkList}>
                {group.items.map(item => (
                  <li key={item}><CheckIcon />{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
  const { t } = useTranslation()
  const { images, wideGallery, imageLabels, imageCaptions, slideDuration = 5000 } = page
  const width = wideGallery ? 1440 : 1254
  const height = wideGallery ? 1080 : 1254
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [paused, setPaused] = useState(false)
  const swipeStart = useRef<number | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const iconGradientId = useId()

  useLayoutEffect(() => {
    const stage = stageRef.current
    const frame = stage?.parentElement
    const gallery = frame?.parentElement
    const layout = gallery?.parentElement
    const hero = layout?.parentElement
    const intro = gallery?.previousElementSibling
    const controls = gallery?.querySelector<HTMLElement>(`.${styles.galleryControls}`)
    const dots = gallery?.querySelector<HTMLElement>(`.${styles.galleryDots}`)
    if (!stage || !frame || !layout || !hero || !intro || !controls || !dots) return

    const stacked = matchMedia('(max-width: 1000px)')
    const minimumStageWidth = 250
    const minimumScale = .75

    const fitStage = () => {
      const stageHeight = stage.offsetHeight
      const stageWidth = stage.offsetWidth
      if (!stageHeight || !stageWidth) return
      const heroStyle = getComputedStyle(hero)
      const footer = wideGallery && stacked.matches ? controls : dots
      const footerHeight = footer.offsetHeight + parseFloat(getComputedStyle(footer).marginTop)
      const introHeight = stacked.matches
        ? intro.getBoundingClientRect().height + parseFloat(getComputedStyle(layout).rowGap)
        : 0
      const available = window.innerHeight - parseFloat(heroStyle.getPropertyValue('--header'))
        - parseFloat(heroStyle.paddingBlockStart) - parseFloat(heroStyle.paddingBlockEnd) - footerHeight - introHeight
      const minScale = Math.max(minimumScale, Math.min(1, minimumStageWidth / stageWidth))
      const scale = Math.min(1, Math.max(minScale, available / stageHeight))
      frame.style.setProperty('--gallery-stage-scale', scale < 1 ? String(scale) : 'none')
      frame.style.setProperty('--gallery-stage-height', scale < 1 ? `${stageHeight * scale}px` : 'auto')
    }

    fitStage()
    const observer = new ResizeObserver(fitStage)
    observer.observe(stage)
    observer.observe(intro)
    observer.observe(controls)
    observer.observe(dots)
    window.addEventListener('resize', fitStage)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', fitStage)
    }
  }, [wideGallery])

  useEffect(() => {
    if (images.length < 2 || hovered || focused || paused) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setTimeout> | undefined

    function schedule() {
      clearTimeout(timer)
      if (!motion.matches) timer = setTimeout(() => setActive(index => (index + 1) % images.length), slideDuration)
    }

    schedule()
    motion.addEventListener('change', schedule)
    return () => {
      clearTimeout(timer)
      motion.removeEventListener('change', schedule)
    }
  }, [active, focused, hovered, images.length, paused, slideDuration])

  if (images.length === 1) return <img className={styles.heroImage} src={images[0]} alt="" width="1254" height="1254" fetchPriority="high" />

  return (
    <div
      role="region"
      className={wideGallery ? `${styles.gallery} ${styles.galleryWide}` : styles.gallery}
      data-slide={wideGallery ? active : undefined}
      style={imageCaptions ? {
        '--gallery-icon-gold': `url(#${iconGradientId}-gold)`,
        '--gallery-icon-steel': `url(#${iconGradientId}-steel)`,
      } as CSSProperties : undefined}
      aria-roledescription={t('gallery.carousel')}
      aria-label={t('gallery.label')}
      onPointerEnter={event => { if (event.pointerType !== 'touch') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    >
      {imageCaptions && (
        <svg className={styles.galleryIconPaint} width="0" height="0" aria-hidden="true">
          <defs>
            <linearGradient id={`${iconGradientId}-gold`} x1="4" y1="0" x2="19" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#edb34e" />
              <stop offset=".36" stopColor="#fff5cf" />
              <stop offset=".52" stopColor="#ffe2a0" />
              <stop offset=".66" stopColor="#c1882e" />
              <stop offset="1" stopColor="#ffdb83" />
            </linearGradient>
            <linearGradient id={`${iconGradientId}-steel`} x1="4" y1="0" x2="19" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#80b7d8" />
              <stop offset=".37" stopColor="#effbff" />
              <stop offset=".55" stopColor="#b8d8e9" />
              <stop offset=".68" stopColor="#719bb7" />
              <stop offset="1" stopColor="#d3f5ff" />
            </linearGradient>
          </defs>
        </svg>
      )}
      <div className={styles.galleryFrame}>
        <div
          ref={stageRef}
          className={styles.galleryStage}
          onPointerDown={event => {
            if (wideGallery && event.pointerType === 'touch' && !(event.target as Element).closest('button')) {
              swipeStart.current = event.clientX
            }
          }}
          onPointerUp={event => {
            if (swipeStart.current === null) return
            const distance = event.clientX - swipeStart.current
            swipeStart.current = null
            if (Math.abs(distance) < 40) return
            setActive(index => (index + images.length + (distance < 0 ? 1 : -1)) % images.length)
          }}
          onPointerCancel={() => { swipeStart.current = null }}
        >
          {images.map((image, index) => {
            const isActive = index === active
            const caption = imageCaptions?.[index]
            const artwork = (
              <img
                key={image}
                className={styles.heroImage}
                src={image}
                alt={imageLabels?.[index] ? t(imageLabels[index]) : ''}
                width={width}
                height={height}
                aria-hidden={!isActive}
                data-active={isActive}
                draggable={false}
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            )
            if (!wideGallery) return artwork

            const relativeIndex = (index - active + images.length) % images.length
            const offset = relativeIndex > images.length / 2 ? relativeIndex - images.length : relativeIndex
            return (
              <div key={image} className={styles.galleryCard} data-offset={offset} data-theme={index} aria-hidden={!isActive}>
                <div className={styles.galleryPhoto}>{artwork}</div>
                <ConsortiumBrand className={styles.galleryBrand} flagsClassName={styles.galleryFlags} fabric playing={isActive} />
                <div className={styles.galleryArt}>
                  {caption && (
                    <div className={styles.galleryHeading}>
                      <h2><span>{t(caption.title)}</span></h2>
                    </div>
                  )}
                </div>
                {caption && (
                  <ul className={styles.galleryCaption}>
                    {caption.lines.map(({ key, Icon }) => (
                      <li key={key}><Icon /><span>{t(key)}</span></li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </div>
      <div className={styles.galleryControls}>
        <button
          className={`${styles.galleryArrow} ${styles.galleryPrevious}`}
          type="button"
          aria-label={t('gallery.previous')}
          onClick={() => setActive(index => (index + images.length - 1) % images.length)}
        >
          <ChevronRightIcon />
        </button>
        <div className={styles.galleryDots}>
          {page.slideDuration && (
            <button
              className={styles.galleryPlayback}
              type="button"
              aria-label={t(paused ? 'gallery.play' : 'gallery.pause')}
              onClick={() => setPaused(value => !value)}
            >
              {paused ? <PlayIcon /> : <PauseIcon />}
            </button>
          )}
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={t('gallery.slide', { number: index + 1, total: images.length })}
              aria-current={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <button
          className={`${styles.galleryArrow} ${styles.galleryNext}`}
          type="button"
          aria-label={t('gallery.next')}
          onClick={() => setActive(index => (index + 1) % images.length)}
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  )
}

export function DirectionSections({ direction, page, language }: { direction: Direction; page: DirectionPage; language: Language }) {
  return (
    <>
      <Technologies page={page} />
      <Stages page={page} />
      <Highlights page={page} />
      <Partner page={page} language={language} />
      {isSector(direction) && <Calculator sector={direction} language={language} />}
      <Assessment page={page} />
    </>
  )
}

import { useId, type ReactNode } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Calculator } from '../features/calculators'
import { FeedbackForm } from '../features/contacts'
import {
  brand, contacts, emailHref, mapHref, phoneHref, route, sectors, whatsappHref, type Language, type Sector,
} from '../shared/site'
import {
  ActionLink, ArrowRightIcon, AwardIcon, Card, CheckIcon, ChevronRightIcon, ClockIcon, Container, GlobeIcon, HomeIcon,
  LayersIcon, LightbulbIcon, MailIcon, MapPinIcon, PhoneIcon, RouteIcon, ScaleIcon, ShieldCheckIcon, UserCheckIcon,
} from '../shared/ui'
import { BlueprintBackdrop, Consultation, HeroSlider, Process } from '../widgets'
import styles from './pages.module.css'

function Breadcrumbs({
  language, current, parent,
}: {
  language: Language
  current: string
  parent?: { label: string; to: string }
}) {
  const { t } = useTranslation()
  return (
    <nav aria-label={t('contacts.breadcrumb')}>
      <ol className={styles.breadcrumbs}>
        <li><Link to={route(language)}><HomeIcon />{t('nav.home')}</Link></li>
        {parent && <li><ChevronRightIcon /><Link to={parent.to}>{parent.label}</Link></li>}
        <li aria-current="page"><ChevronRightIcon />{current}</li>
      </ol>
    </nav>
  )
}

function Hero({
  title, description, media, target, action, breadcrumbs, animated = false,
}: {
  title: string
  description: string
  media: ReactNode
  target: string
  action: string
  breadcrumbs?: ReactNode
  animated?: boolean
}) {
  const { t } = useTranslation()
  return (
    <section className={styles.hero}>
      <BlueprintBackdrop animated={animated} />
      <Container className={styles.heroLayout}>
        <div>
          {breadcrumbs ?? <p className={styles.eyebrow}>{t('region')}</p>}
          <h1>{title}</h1>
          <p className={styles.heroDescription}>{description}</p>
          <ActionLink href={`#${target}`}>{action} <span aria-hidden="true">↓</span></ActionLink>
        </div>
        {media}
      </Container>
    </section>
  )
}

export function HomePage({ language }: { language: Language }) {
  const { t } = useTranslation()
  return (
    <>
      <Hero
        title={t('home.title')}
        description={t('home.description')}
        media={<HeroSlider />}
        target="sectors"
        action={t('nav.sectors')}
        animated
      />
      <section id="sectors" className={`${styles.catalog} ${styles.sectors}`}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>{t('home.sectorsEyebrow')}</p>
            <h2>{t('nav.sectors')}</h2>
            <p>{t('home.sectorsDescription')}</p>
          </div>
          <div className={styles.grid}>
            {sectors.map(sector => (
              <Card key={sector} className={styles.sectorCard}>
                <Link to={route(language, sector)}>
                  <img src={`/media/${sector}.jpg`} alt="" width="1536" height="1024" loading="lazy" />
                  <h3>{t(`sectors.${sector}.name`)}</h3>
                  <p>{t(`sectors.${sector}.description`)}</p>
                  <span className={styles.explore}>{t('home.explore')} <span aria-hidden="true">↗</span></span>
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>
      <Cases language={language} />
      <Process />
      <Consultation />
    </>
  )
}

const cases = ['pipelines', 'power', 'facades'] as const

function Cases({ language }: { language: Language }) {
  const { t } = useTranslation()
  const projects = route(language, 'projects')
  return (
    <section className={styles.cases}>
      <Container>
        <div className={styles.sectionHeading}>
          <p className={styles.sectionEyebrow}>{t('cases.eyebrow')}</p>
          <h2>{t('cases.title')}</h2>
          <p>{t('cases.description')}</p>
        </div>
        <div className={styles.caseGrid}>
          {cases.map(sector => (
            <article key={sector} className={styles.caseCard}>
              <div className={styles.caseMedia}>
                <img src={`/media/${sector}.jpg`} alt="" width="1536" height="1024" loading="lazy" />
                <span className={styles.caseTag}>{t(`sectors.${sector}.name`)}</span>
              </div>
              <div className={styles.caseBody}>
                <div className={styles.caseText}>
                  <h3 id={`case-${sector}`}>{t(`cases.items.${sector}.title`)}</h3>
                  <p>{t(`cases.items.${sector}.text`)}</p>
                </div>
                <ul>
                  {(t(`cases.items.${sector}.works`, { returnObjects: true }) as string[]).map(work => (
                    <li key={work}><span aria-hidden="true"><CheckIcon /></span>{work}</li>
                  ))}
                </ul>
                <Link to={projects} className={styles.caseMore} aria-describedby={`case-${sector}`}>
                  {t('cases.more')}
                </Link>
              </div>
            </article>
          ))}
        </div>
        <Link to={projects} className={styles.allCases}>
          {t('cases.all')} <span aria-hidden="true">→</span>
        </Link>
      </Container>
    </section>
  )
}

export function SectorPage({ sector, language }: { sector: Sector; language: Language }) {
  const { t } = useTranslation()
  return (
    <>
      <Hero
        title={t(`sectors.${sector}.title`)}
        description={t(`sectors.${sector}.description`)}
        media={<img className={styles.heroImage} src={`/media/${sector}.jpg`} alt="" width="1536" height="1024" fetchPriority="high" />}
        target="estimate"
        action={t('estimate.title')}
        breadcrumbs={(
          <Breadcrumbs
            language={language}
            current={t(`sectors.${sector}.name`)}
            parent={{ label: t('nav.sectors'), to: `${route(language)}#sectors` }}
          />
        )}
      />
      <SectorExplainer sector={sector} />
      <Calculator sector={sector} language={language} />
      <Consultation />
    </>
  )
}

function SectorExplainer({ sector }: { sector: Sector }) {
  const { t } = useTranslation()
  const facts = t(`explainer.${sector}.facts`, { returnObjects: true }) as { value: string; label: string }[]
  return (
    <section className={styles.explainer}>
      <Container className={styles.explainerLayout}>
        <div className={styles.whoText}>
          <p className={styles.sectionEyebrow}>{t('explainer.eyebrow')}</p>
          <h2>{t(`explainer.${sector}.title`)}</h2>
          {(t(`explainer.${sector}.text`, { returnObjects: true }) as string[]).map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h3 className={styles.scopeTitle}>{t('explainer.scopeTitle')}</h3>
          <ul className={styles.scope}>
            {(t(`explainer.${sector}.scope`, { returnObjects: true }) as string[]).map(item => (
              <li key={item}><span aria-hidden="true"><CheckIcon /></span>{item}</li>
            ))}
          </ul>
        </div>
        <aside className={styles.insight}>
          <h3>{t('explainer.contextTitle')}</h3>
          <p>{t(`explainer.${sector}.context`)}</p>
          <dl>
            {facts.map(fact => (
              <div key={fact.value}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
          <small>{t(`explainer.${sector}.source`)}</small>
        </aside>
      </Container>
    </section>
  )
}

function PageHero({
  language, current, title, description,
}: {
  language: Language
  current: string
  title: ReactNode
  description: string
}) {
  return (
    <section className={styles.hero}>
      <BlueprintBackdrop />
      <Container className={styles.pageHero}>
        <Breadcrumbs language={language} current={current} />
        <h1>{title}</h1>
        <p className={styles.heroDescription}>{description}</p>
      </Container>
    </section>
  )
}

const stats = [
  { key: 'countries', value: '2', icon: <GlobeIcon /> },
  { key: 'sectors', value: '4', icon: <LayersIcon /> },
  { key: 'stages', value: '6', icon: <RouteIcon /> },
  { key: 'engineer', value: '1', icon: <UserCheckIcon /> },
] as const

const highlights = ['transparency', 'cycle'] as const

const values = [
  { key: 'professionalism', icon: <AwardIcon /> },
  { key: 'technology', icon: <LightbulbIcon /> },
  { key: 'reliability', icon: <ShieldCheckIcon /> },
  { key: 'honesty', icon: <ScaleIcon /> },
] as const

const team = ['almat', 'eldar', 'lan', 'denis', 'miras', 'omarov', 'rinit', 'dias', 'leila'] as const

const backdrops: Partial<Record<typeof team[number], string>> = {
  omarov: styles.powerBackdrop,
  rinit: styles.logisticsBackdrop,
  dias: styles.supplyBackdrop,
  leila: styles.marketingBackdrop,
}

const originals: Partial<Record<typeof team[number], string>> = {
  eldar: styles.framedPortrait,
  lan: styles.framedPortrait,
  denis: styles.framedPortrait,
  miras: styles.mirasPortrait,
}

export function AboutPage({ language }: { language: Language }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHero
        language={language}
        current={t('nav.about')}
        title={<>{t('about.heading')} <span className={styles.heroAccent}>{brand}</span></>}
        description={t('about.description')}
      />
      <section className={styles.stats}>
        <Container>
          <ul className={styles.statGrid}>
            {stats.map(stat => (
              <li key={stat.key}>
                <span className={styles.statIcon} aria-hidden="true">{stat.icon}</span>
                <div>
                  <strong>{stat.value}</strong>
                  <span>{t(`about.stats.${stat.key}`)}</span>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className={styles.who}>
        <Container className={styles.whoLayout}>
          <div className={styles.whoText}>
            <p className={styles.sectionEyebrow}>{t('about.whoEyebrow')}</p>
            <h2>{t('about.whoTitle')}</h2>
            {(t('about.whoText', { returnObjects: true }) as string[]).map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className={styles.highlights}>
              {highlights.map(item => (
                <li key={item}>
                  <span aria-hidden="true"><CheckIcon /></span>
                  <div>
                    <strong>{t(`about.highlights.${item}.title`)}</strong>
                    <span>{t(`about.highlights.${item}.text`)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <figure className={styles.whoMedia}>
            <img src="/media/city.jpg" alt="" width="1536" height="1024" loading="lazy" />
            <figcaption className={styles.whoBadge}>
              <span aria-hidden="true"><ShieldCheckIcon /></span>
              <span>{t('about.badgeLabel')}<strong>{t('about.badgeTitle')}</strong></span>
            </figcaption>
          </figure>
        </Container>
      </section>
      <section className={`${styles.catalog} ${styles.teamSection}`}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>{t('about.teamHeading')}</p>
            <h2>{t('about.teamTitle')}</h2>
          </div>
          <div className={styles.team}>
            {team.map(person => (
              <Card key={person} className={styles.person}>
                <span className={`${styles.portrait} ${backdrops[person] ?? styles.leaderBackdrop}`}>
                  <img
                    className={originals[person]}
                    src={`/media/team/${person}.${originals[person] ? 'jpg' : 'png'}`}
                    alt=""
                    width="184"
                    height="184"
                  />
                </span>
                <p className={styles.role}>{t(`about.team.${person}.role`)}</p>
                <h3>{t(`about.team.${person}.name`)}</h3>
                <p>{t(`about.team.${person}.description`)}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
      <section className={styles.values}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>{t('about.valuesEyebrow')}</p>
            <h2>{t('about.valuesTitle')}</h2>
          </div>
          <div className={styles.valueGrid}>
            {values.map(value => (
              <Card key={value.key} className={styles.valueCard}>
                <span className={styles.contactIcon} aria-hidden="true">{value.icon}</span>
                <h3>{t(`about.values.${value.key}.title`)}</h3>
                <p>{t(`about.values.${value.key}.text`)}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
      <section className={styles.cta}>
        <Container className={styles.ctaContent}>
          <h2>{t('about.ctaTitleStart')} <span>{t('about.ctaTitleAccent')}</span></h2>
          <p>{t('about.ctaDescription')}</p>
          <div className={styles.ctaActions}>
            <Link to={`${route(language, 'contacts')}#feedback`} className={styles.ctaPrimary}>
              {t('about.ctaContact')}<ArrowRightIcon />
            </Link>
            <Link to={route(language, 'projects')} className={styles.ctaSecondary}>{t('about.ctaProjects')}</Link>
          </div>
        </Container>
      </section>
    </>
  )
}

export function ContactsPage({ language }: { language: Language }) {
  const { t } = useTranslation()
  const formTitle = useId()
  return (
    <>
      <PageHero
        language={language}
        current={t('contacts.title')}
        title={t('contacts.heading')}
        description={t('contacts.description')}
      />
      <section className={styles.contactInfo}>
        <Container className={styles.contactGrid}>
          <Card className={styles.contactCard}>
            <span className={styles.contactIcon} aria-hidden="true"><MapPinIcon /></span>
            <h2>{t('contacts.office')}</h2>
            <p>{t('contacts.city')}</p>
            <p>{t('contacts.address')}</p>
          </Card>
          <Card className={styles.contactCard}>
            <span className={styles.contactIcon} aria-hidden="true"><PhoneIcon /></span>
            <h2>{t('contacts.phone')}</h2>
            <p>{t('contacts.phoneLabel')}</p>
            <a href={phoneHref}>{contacts.phone}</a>
            <a className={styles.contactExtra} href={whatsappHref} target="_blank" rel="noreferrer">{t('contacts.whatsapp')}</a>
          </Card>
          <Card className={styles.contactCard}>
            <span className={styles.contactIcon} aria-hidden="true"><MailIcon /></span>
            <h2>{t('contacts.email')}</h2>
            <p>{t('contacts.emailLabel')}</p>
            <a href={emailHref}>{contacts.email}</a>
          </Card>
          <Card className={styles.contactCard}>
            <span className={styles.contactIcon} aria-hidden="true"><ClockIcon /></span>
            <h2>{t('contacts.schedule')}</h2>
            <p>{t('contacts.hours')}</p>
            <strong>{t('contacts.weekend')}</strong>
          </Card>
        </Container>
      </section>
      <section id="feedback" className={styles.contactMain}>
        <Container className={styles.contactLayout}>
          <div className={styles.map}>
            <div className={styles.mapCanvas} aria-hidden="true">
              <span className={styles.mapPin}><MapPinIcon /></span>
            </div>
            <p className={styles.mapAddress}>{t('contacts.city')}, {t('contacts.address')}</p>
            <a className={styles.mapLink} href={mapHref} target="_blank" rel="noreferrer">{t('contacts.openMap')}</a>
          </div>
          <Card className={styles.contactForm} aria-labelledby={formTitle}>
            <p className={styles.sectionEyebrow}>{t('contacts.formEyebrow')}</p>
            <h2 id={formTitle}>{t('contacts.formTitle')}</h2>
            <p className={styles.contactFormDescription}>{t('contacts.formDescription')}</p>
            <FeedbackForm variant="page" />
          </Card>
        </Container>
      </section>
    </>
  )
}

export function UpcomingPage({ page, language }: { page: 'products' | 'projects'; language: Language }) {
  const { t } = useTranslation()
  return (
    <PageHero
      language={language}
      current={t(`${page}.title`)}
      title={t(`${page}.title`)}
      description={t('upcoming.description')}
    />
  )
}

export { StatusPage } from './status'

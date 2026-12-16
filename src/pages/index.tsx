import { Fragment, useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Calculator } from '../features/calculators'
import { FeedbackForm } from '../features/contacts'
import {
  companyName, contacts, directionMedia, directions, directionTitleKey, emailHref, mapHref, newsArticleRoute, newsStories, phoneHref, route, whatsappHref,
  type Language, type NewsStory, type Sector,
} from '../shared/site'
import {
  ActionLink, ArrowRightIcon, AwardIcon, Card, CheckIcon, ChevronRightIcon, ClockIcon, Container, GlobeIcon, HomeIcon,
  FactoryIcon, LayersIcon, LightbulbIcon, MailIcon, MapPinIcon, PhoneIcon, RouteIcon, ScaleIcon, ShieldCheckIcon,
  UserCheckIcon,
} from '../shared/ui'
import { DirectionCardMedia } from '../shared/ui/direction-card-media'
import { BlueprintBackdrop, Consultation, HeroVisit, Process, directionName } from '../widgets'
import { BusinessVisits } from '../widgets/business-visits'
import { HomeNews, NewsPage, newsLogos } from './news'
import { HomePartners, PartnersContent } from './partners'
import { DirectionHeroImage, DirectionSections, directionPages } from './direction'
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
  title, description, media, target, action, breadcrumbs, animated = false, fullScreen = false,
}: {
  title: string
  description: string
  media: ReactNode
  target?: string
  action?: string
  breadcrumbs?: ReactNode
  animated?: boolean
  fullScreen?: boolean
}) {
  const { t } = useTranslation()
  return (
    <section className={fullScreen ? `${styles.hero} ${styles.heroFull}` : styles.hero}>
      <BlueprintBackdrop animated={animated} />
      <Container className={styles.heroLayout}>
        <div>
          {breadcrumbs ?? <p className={styles.eyebrow}>{t('region')}</p>}
          <h1>{title}</h1>
          <p className={styles.heroDescription}>{description}</p>
          {target && action && <ActionLink href={`#${target}`}>{action} <span aria-hidden="true">↓</span></ActionLink>}
        </div>
        {media}
      </Container>
    </section>
  )
}

export function HomePage({ language }: { language: Language }) {
  const { t } = useTranslation()
  const [visitOpen, setVisitOpen] = useState(false)
  return (
    <>
      <Hero
        title={t('home.title')}
        description={t('home.description')}
        media={<HeroVisit language={language} onVisitApply={() => setVisitOpen(true)} />}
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
            {directions.map((sector, index) => (
              <Card key={sector} className={styles.sectorCard}>
                <Link to={route(language, sector)}>
                  <span className={styles.sectorMedia}>
                    <DirectionCardMedia direction={sector} size="medium" />
                    <span className={styles.sectorIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  </span>
                  <h3>{t(`home.directions.${sector}.title`)}</h3>
                  <p>{t(`home.directions.${sector}.description`, { defaultValue: t(`sectors.${sector}.description`) })}</p>
                  <span className={styles.explore}>
                    {t('home.explore')}
                    <span className={styles.exploreArrow} aria-hidden="true"><ArrowRightIcon /></span>
                  </span>
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>
      <BusinessVisits language={language} open={visitOpen} onOpenChange={setVisitOpen} />
      <HomeNews language={language} />
      <HomePartners language={language} />
      <Process />
      <Consultation />
    </>
  )
}

export function NewDirectionPage({ direction, language }: { direction: 'cables'; language: Language }) {
  const { t } = useTranslation()
  const title = t(directionTitleKey(direction))
  const page = directionPages[direction]
  return (
    <>
      <Hero
        title={title}
        description={t(`home.directions.${direction}.description`)}
        media={page ? <DirectionHeroImage page={page} /> : <img className={styles.heroImage} src={directionMedia[direction]} alt="" width="1280" height="720" />}
        target={page ? 'assessment' : undefined}
        fullScreen={Boolean(page)}
        action={page ? t(`${page.prefix}.action`) : undefined}
        breadcrumbs={(
          <Breadcrumbs
            language={language}
            current={title}
            parent={{ label: t('nav.sectors'), to: `${route(language)}#sectors` }}
          />
        )}
      />
      {page && <DirectionSections direction={direction} page={page} language={language} />}
    </>
  )
}

export function SectorPage({ sector, language }: { sector: Sector; language: Language }) {
  const { t } = useTranslation()
  const page = directionPages[sector]
  return (
    <>
      <Hero
        title={t(directionTitleKey(sector))}
        description={t(`sectors.${sector}.description`)}
        media={page ? <DirectionHeroImage page={page} /> : <img className={styles.heroImage} src={directionMedia[sector]} alt="" width="1280" height="720" fetchPriority="high" />}
        target={page ? 'assessment' : 'estimate'}
        fullScreen={Boolean(page)}
        action={t(page ? `${page.prefix}.action` : 'estimate.title')}
        breadcrumbs={(
          <Breadcrumbs
            language={language}
            current={t(`sectors.${sector}.name`)}
            parent={{ label: t('nav.sectors'), to: `${route(language)}#sectors` }}
          />
        )}
      />
      <SectorExplainer sector={sector} showScope={!page} />
      {page ? <DirectionSections direction={sector} page={page} language={language} /> : <Calculator sector={sector} language={language} />}
      {!page && <Consultation />}
    </>
  )
}

function SectorExplainer({ sector, showScope = true }: { sector: Sector; showScope?: boolean }) {
  const { t } = useTranslation()
  const facts = t(`explainer.${sector}.facts`, { returnObjects: true }) as { value: string; label: string }[]
  return (
    <section className={styles.explainer} data-sector={sector}>
      <Container className={styles.explainerLayout}>
        <div className={styles.whoText}>
          <p className={styles.sectionEyebrow}>{t('explainer.eyebrow')}</p>
          <h2>{t(`explainer.${sector}.title`)}</h2>
          {(t(`explainer.${sector}.text`, { returnObjects: true }) as string[]).map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {sector === 'pipelines' && (
            <div className={styles.residentBenefit}>
              <span className={styles.residentIcon} aria-hidden="true"><UserCheckIcon /></span>
              <div>
                <h3>{t('explainer.pipelines.residents.title')}</h3>
                <p>{t('explainer.pipelines.residents.text')}</p>
              </div>
            </div>
          )}
          {showScope && (
            <>
              <h3 className={styles.scopeTitle}>{t('explainer.scopeTitle')}</h3>
              <ul className={styles.scope}>
                {(t(`explainer.${sector}.scope`, { returnObjects: true }) as string[]).map(item => (
                  <li key={item}><span aria-hidden="true"><CheckIcon /></span>{item}</li>
                ))}
              </ul>
            </>
          )}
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
  language, current, title, description, parent,
}: {
  language: Language
  current: string
  parent?: { label: string; to: string }
  title: ReactNode
  description: string
}) {
  return (
    <section className={styles.hero}>
      <BlueprintBackdrop />
      <Container className={styles.pageHero}>
        <Breadcrumbs language={language} current={current} parent={parent} />
        <h1>{title}</h1>
        <p className={styles.heroDescription}>{description}</p>
      </Container>
    </section>
  )
}

const stats = [
  { key: 'countries', value: '2', icon: <GlobeIcon /> },
  { key: 'sectors', value: String(directions.length), icon: <LayersIcon /> },
  { key: 'stages', value: '6', icon: <RouteIcon /> },
  { key: 'contract', value: '1', icon: <ShieldCheckIcon /> },
] as const

const highlights = ['transparency', 'cycle'] as const

const sides = [
  { key: 'kz', Icon: UserCheckIcon },
  { key: 'cn', Icon: FactoryIcon },
] as const

const values = [
  { key: 'professionalism', icon: <AwardIcon /> },
  { key: 'technology', icon: <LightbulbIcon /> },
  { key: 'reliability', icon: <ShieldCheckIcon /> },
  { key: 'honesty', icon: <ScaleIcon /> },
] as const

const team = ['almat', 'eldar', 'lan', 'denis', 'ekaterina', 'miras', 'omarov', 'rinit', 'dias', 'leila'] as const

export function AboutPage({ language }: { language: Language }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHero
        language={language}
        current={t('nav.about')}
        title={<>{t('about.heading')} <span className={styles.heroAccent}>{companyName}</span></>}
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
            <img src="/media/about/consortium-cover.webp" alt="" width="1280" height="960" loading="lazy" />
            <figcaption className={styles.whoBadges}>
              <span className={styles.whoBadge}>
                <span aria-hidden="true"><ShieldCheckIcon /></span>
                <span>{t('about.badgeLabel')}<strong>{t('about.badgeTitle')}</strong></span>
              </span>
              <span className={styles.whoBadge}>
                <span aria-hidden="true"><AwardIcon /></span>
                <span>{t('about.badges.quality.label')}<strong>{t('about.badges.quality.title')}</strong></span>
              </span>
              <span className={styles.whoBadge}>
                <span aria-hidden="true"><UserCheckIcon /></span>
                <span>{t('about.badges.install.label')}<strong>{t('about.badges.install.title')}</strong></span>
              </span>
            </figcaption>
          </figure>
        </Container>
      </section>
      <section className={styles.consortium}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>{t('about.consortiumEyebrow')}</p>
            <h2>{t('about.consortiumTitle')}</h2>
            <p>{t('about.consortiumText')}</p>
          </div>
          <div className={styles.sides}>
            {sides.map(({ key, Icon }, index) => (
              <Fragment key={key}>
                {index > 0 && <span className={styles.bridge} aria-hidden="true"><RouteIcon /></span>}
                <Card className={`${styles.side} ${styles[key]}`}>
                  <span className={styles.sideIcon} aria-hidden="true"><Icon /></span>
                  <h3>{t(`about.${key}.title`)}</h3>
                  <ul>
                    {(t(`about.${key}.items`, { returnObjects: true }) as string[]).map(item => (
                      <li key={item}><CheckIcon aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </Card>
              </Fragment>
            ))}
          </div>
        </Container>
      </section>
      <section id="directions" className={styles.aboutDirections}>
        <Container>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>{t('about.directionsEyebrow')}</p>
            <h2>{t('about.directionsTitle')}</h2>
          </div>
          <ul className={styles.directionGrid}>
            {directions.map(direction => (
              <li key={direction}>
                <Link to={route(language, direction)}>
                  <DirectionCardMedia direction={direction} size="medium" />
                  <span>{direction === 'cooling' ? t('sectors.cooling.cardTitle') : directionName(t, direction)}<ArrowRightIcon /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section className={styles.partners}>
        <Container className={styles.partnersLayout}>
          <div>
            <p className={styles.sectionEyebrow}>{t('about.partnersEyebrow')}</p>
            <h2>{t('about.partnersTitle')}</h2>
            <p>{t('about.partnersText')}</p>
          </div>
          <ul>
            {newsStories.filter(story => newsLogos[story]).map(story => (
              <li key={story}>
                <Link to={newsArticleRoute(language, story)} aria-label={t(`news.items.${story}.title`)}>
                  <img src={newsLogos[story]} alt="" loading="lazy" />
                </Link>
              </li>
            ))}
          </ul>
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
                <img className={styles.photo} src={`/content/team/${person}.jpg`} alt="" width="184" height="184" loading="lazy" />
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
          <ul className={styles.valueList}>
            {values.map(value => (
              <li key={value.key}>
                <span className={styles.contactIcon} aria-hidden="true">{value.icon}</span>
                <div>
                  <h3>{t(`about.values.${value.key}.title`)}</h3>
                  <p>{t(`about.values.${value.key}.text`)}</p>
                </div>
              </li>
            ))}
          </ul>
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
            <a href="#directions" className={styles.ctaSecondary}>{t('about.ctaDirections')}</a>
          </div>
        </Container>
      </section>
    </>
  )
}

export function NewsSectionPage({ language, story }: { language: Language; story?: NewsStory }) {
  const { t } = useTranslation()
  return (
    <>
      {story ? (
        <PageHero
          language={language}
          parent={{ label: t('nav.news'), to: route(language, 'news') }}
          current={t(`news.items.${story}.title`)}
          title={t(`news.items.${story}.title`)}
          description={t(`news.items.${story}.summary`)}
        />
      ) : (
        <PageHero language={language} current={t('nav.news')} title={t('news.title')} description={t('news.subtitle')} />
      )}
      <NewsPage language={language} story={story} />
    </>
  )
}

export function PartnersPage({ language }: { language: Language }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHero language={language} current={t('nav.partners')} title={t('partners.title')} description={t('partners.description')} />
      <PartnersContent language={language} />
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
            <strong>{t('contacts.weekdays')}</strong>
            <p>{t('contacts.weekend')}</p>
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

export function UpcomingPage({ page, language }: { page: 'products'; language: Language }) {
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

import { useEffect, useId, useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { newsArticleRoute, route, type Language, type NewsStory } from '../shared/site'
import {
  ArrowRightIcon, AwardIcon, CameraIcon, ChevronRightIcon, Container, FactoryIcon, GlobeIcon, MapPinIcon, Modal, RouteIcon,
  ShieldCheckIcon, SunIcon,
} from '../shared/ui'
import styles from './partners.module.css'

type Photo = { src: string; width: number; height: number; key: string }
type License = { category: string; number: string; date: string }
type Partner = {
  key: 'monolit' | 'koktau' | 'sgfrutis' | 'tongsheng' | 'longi'
  Icon: typeof FactoryIcon
  license?: License
  gallery?: { group: string; photos: Photo[] }[]
  // the poster is drawn in each site language: {language} in src becomes ru, kk, en or zh
  poster?: Photo
  logo?: string
  // a story about the partner: the side card shows its cover and links to it
  news?: { story: NewsStory; cover: Photo }
}

const monolitPhoto = (key: string, width: number, height: number): Photo => (
  { src: `/content/partners/monolit/${key}.jpg`, width, height, key }
)

export const partners: Partner[] = [
  {
    key: 'monolit',
    Icon: FactoryIcon,
    license: { category: 'I', number: '14009586', date: '30.06.2014' },
    gallery: [
      {
        group: 'objects',
        photos: [
          monolitPhoto('nursaya', 625, 417),
          monolitPhoto('nauryz', 597, 457),
          monolitPhoto('minfin', 617, 411),
          monolitPhoto('school-198', 1600, 1033),
          monolitPhoto('kazakhtelecom', 1600, 1061),
          monolitPhoto('pavlodar-center', 1600, 1040),
          monolitPhoto('microdistrict-9', 800, 534),
          monolitPhoto('dormitory', 530, 353),
          monolitPhoto('atyrau', 417, 630),
          monolitPhoto('townhouse', 394, 204),
          monolitPhoto('school-55', 380, 254),
          monolitPhoto('baldauren', 345, 220),
          monolitPhoto('house-1999', 245, 340),
        ],
      },
      {
        group: 'base',
        photos: [
          monolitPhoto('concrete-plant', 535, 357),
          monolitPhoto('railway', 449, 299),
          monolitPhoto('warehouses', 515, 343),
          monolitPhoto('crane', 579, 422),
          monolitPhoto('hotel', 506, 337),
        ],
      },
    ],
  },
  {
    key: 'koktau',
    Icon: ShieldCheckIcon,
    license: { category: 'III', number: '17002396', date: '10.02.2017' },
  },
  {
    key: 'sgfrutis',
    Icon: GlobeIcon,
    poster: { src: '/content/partners/sg-frutis/poster-{language}.jpg', width: 864, height: 1152, key: 'poster' },
    logo: '/media/partners/sg-frutis.png',
  },
  {
    key: 'tongsheng',
    Icon: RouteIcon,
    logo: '/media/partners/tongsheng.png',
    news: { story: 'tongsheng', cover: { src: '/content/news/tongsheng/handshake.jpg', width: 899, height: 674, key: 'news' } },
  },
  {
    key: 'longi',
    Icon: SunIcon,
    logo: '/media/news/longi.svg',
    news: { story: 'longi', cover: { src: '/content/news/longi/wind-farm.jpg', width: 1080, height: 672, key: 'news' } },
  },
]

function Lightbox({ photos, index, onIndex, label }: {
  photos: { photo: Photo; caption: string }[]
  index: number | null
  onIndex: (index: number | null) => void
  label: string
}) {
  const { t } = useTranslation()
  const current = index === null ? null : photos[index]
  const step = (delta: number) => {
    if (index !== null) onIndex((index + delta + photos.length) % photos.length)
  }
  useEffect(() => {
    if (index === null || photos.length < 2) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onIndex((index + 1) % photos.length)
      if (event.key === 'ArrowLeft') onIndex((index - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, photos.length, onIndex])
  return (
    <Modal className={styles.lightboxModal} open={current !== null} onClose={() => onIndex(null)} title={current?.caption ?? label} closeLabel={t('partners.gallery.close')}>
      {current && (
        <div className={styles.lightbox}>
          <img
            src={current.photo.src}
            alt={current.caption}
            width={current.photo.width}
            height={current.photo.height}
            // small originals from the presentation: upscale at most 1.6x so they stay sharp
            style={{ maxWidth: Math.round(current.photo.width * 1.6) }}
          />
          {photos.length > 1 && (
            <div className={styles.lightboxControls}>
              <button type="button" onClick={() => step(-1)} aria-label={t('partners.gallery.previous')}>
                <span className={styles.flip}><ChevronRightIcon /></span>
              </button>
              <span aria-live="polite">{t('partners.gallery.counter', { number: (index ?? 0) + 1, total: photos.length })}</span>
              <button type="button" onClick={() => step(1)} aria-label={t('partners.gallery.next')}>
                <ChevronRightIcon />
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}

function Gallery({ partner }: { partner: Partner }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState<number | null>(null)
  const groups = partner.gallery ?? []
  const all = groups.flatMap(({ photos }) => photos.map(photo => ({
    photo, caption: t(`partners.items.${partner.key}.photos.${photo.key}`),
  })))
  const starts = groups.map((_, index) => groups.slice(0, index).reduce((sum, { photos }) => sum + photos.length, 0))
  return (
    <>
      {groups.map(({ group, photos }, groupIndex) => {
        const start = starts[groupIndex]
        return (
          <div key={group} className={styles.galleryGroup}>
            <h4><CameraIcon aria-hidden="true" />{t(`partners.gallery.${group}`)}</h4>
            <ul className={styles.gallery}>
              {photos.map((photo, index) => (
                <li key={photo.key}>
                  <button type="button" onClick={() => setOpen(start + index)}>
                    <img src={photo.src} alt="" width={photo.width} height={photo.height} loading="lazy" />
                    <span>{all[start + index].caption}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
      <Lightbox photos={all} index={open} onIndex={setOpen} label={t(`partners.items.${partner.key}.name`)} />
    </>
  )
}

function LicenseCard({ license }: { license: License }) {
  const { t } = useTranslation()
  return (
    <dl className={styles.license}>
      <div className={styles.licenseTitle}>
        <AwardIcon aria-hidden="true" />
        <dt>{t('partners.license.title')}</dt>
        <dd>{t('partners.license.category', { category: license.category })}</dd>
      </div>
      <div><dt>{t('partners.license.number')}</dt><dd>№ {license.number}</dd></div>
      <div><dt>{t('partners.license.date')}</dt><dd>{license.date}</dd></div>
    </dl>
  )
}

function PartnerSection({ partner, index, language }: { partner: Partner; index: number; language: Language }) {
  const { t } = useTranslation()
  const titleId = useId()
  const key = `partners.items.${partner.key}`
  const text = t(`${key}.text`, { returnObjects: true }) as string[]
  const facts = t(`${key}.facts`, { returnObjects: true, defaultValue: [] }) as { value: string; text: string }[]
  const list = t(`${key}.list`, { returnObjects: true, defaultValue: [] }) as string[]
  const [posterOpen, setPosterOpen] = useState<number | null>(null)
  const poster = partner.poster && { ...partner.poster, src: partner.poster.src.replace('{language}', language) }
  return (
    <section id={partner.key} className={styles.partner} aria-labelledby={titleId}>
      <Container>
        <header className={styles.partnerHeader}>
          <span className={styles.partnerIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <p className={styles.field}>{t(`${key}.field`)}</p>
            <h2 id={titleId}>{t(`${key}.name`)}</h2>
            <p className={styles.city}><MapPinIcon aria-hidden="true" />{t(`${key}.city`)}</p>
          </div>
          {partner.logo && (
            <span className={styles.partnerLogo}>
              <img src={partner.logo} alt={t('partners.logo', { name: t(`${key}.name`) })} loading="lazy" />
            </span>
          )}
        </header>
        <div className={partner.poster ? `${styles.partnerBody} ${styles.withPoster}` : styles.partnerBody}>
          <div className={styles.partnerText}>
            {text.map((paragraph, paragraphIndex) => (
              <p key={paragraph} className={paragraphIndex === 0 ? styles.lead : undefined}>{paragraph}</p>
            ))}
            {list.length > 0 && (
              <div className={styles.listBlock}>
                <h3>{t(`${key}.listTitle`)}</h3>
                <ul className={styles.list}>
                  {list.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            )}
          </div>
          <aside className={styles.partnerAside}>
            {facts.length > 0 && (
              <ul className={styles.facts}>
                {facts.map(fact => <li key={fact.text}><strong>{fact.value}</strong><span>{fact.text}</span></li>)}
              </ul>
            )}
            {partner.license && <LicenseCard license={partner.license} />}
            {partner.news && (
              <Link className={styles.newsCard} to={newsArticleRoute(language, partner.news.story)}>
                <img src={partner.news.cover.src} alt="" width={partner.news.cover.width} height={partner.news.cover.height} loading="lazy" />
                <span>
                  <strong>{t(`news.items.${partner.news.story}.title`)}</strong>
                  <em>{t('partners.news')} <ArrowRightIcon /></em>
                </span>
              </Link>
            )}
            {poster && (
              <>
                <button type="button" className={styles.poster} onClick={() => setPosterOpen(0)}>
                  <img src={poster.src} alt={t(`${key}.photos.poster`)} width={poster.width} height={poster.height} loading="lazy" />
                </button>
                <Lightbox
                  photos={[{ photo: poster, caption: t(`${key}.photos.poster`) }]}
                  index={posterOpen}
                  onIndex={setPosterOpen}
                  label={t(`${key}.name`)}
                />
              </>
            )}
          </aside>
        </div>
        {partner.gallery && <Gallery partner={partner} />}
      </Container>
    </section>
  )
}

export function PartnersContent({ language }: { language: Language }) {
  const { t } = useTranslation()
  return (
    <>
      <nav className={styles.overview} aria-label={t('partners.overview')}>
        <Container>
          <ul>
            {partners.map(({ key, Icon }) => (
              <li key={key}>
                <a href={`#${key}`}>
                  <span className={styles.overviewIcon} aria-hidden="true"><Icon /></span>
                  <span>
                    <strong>{t(`partners.items.${key}.name`)}</strong>
                    <span>{t(`partners.items.${key}.short`)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
      {partners.map((partner, index) => <PartnerSection key={partner.key} partner={partner} index={index} language={language} />)}
      <section className={styles.disclaimer}>
        <Container>
          <p>{t('partners.disclaimer')}</p>
          <Link to={`${route(language, 'contacts')}#feedback`}>{t('partners.cta')} <ArrowRightIcon /></Link>
        </Container>
      </section>
    </>
  )
}

export function HomePartners({ language }: { language: Language }) {
  const { t } = useTranslation()
  const titleId = useId()
  return (
    <section className={styles.homeBlock} aria-labelledby={titleId}>
      <Container>
        <div className={styles.homeHeading}>
          <div>
            <p className={styles.eyebrow}>{t('partners.eyebrow')}</p>
            <h2 id={titleId}>{t('partners.title')}</h2>
            <p>{t('partners.homeText')}</p>
          </div>
          <Link className={styles.homeAll} to={route(language, 'partners')}>{t('partners.all')} <ArrowRightIcon /></Link>
        </div>
        <ul className={styles.homeCards}>
          {partners.map(({ key, Icon, license }) => (
            <li key={key}>
              <Link to={`${route(language, 'partners')}#${key}`}>
                <span className={styles.overviewIcon} aria-hidden="true"><Icon /></span>
                <strong>{t(`partners.items.${key}.name`)}</strong>
                <span>{t(`partners.items.${key}.short`)}</span>
                {license && <em>{t('partners.license.category', { category: license.category })}</em>}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

import { useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { newsArticleRoute, newsStories, route, type Language, type NewsStory } from '../shared/site'
import { ArrowRightIcon, Container, PlayIcon } from '../shared/ui'
import styles from './news.module.css'

export const newsLogos = {
  tongsheng: '/media/news/tongsheng.png',
  longi: '/media/news/longi.svg',
} satisfies Record<NewsStory, string>

type Photo = { src: string; width: number; height: number }
type StoryMedia = { cover?: Photo; photos: Photo[]; video?: { src: string; poster: string } }

const windFarm = { src: '/content/news/longi/wind-farm.jpg', width: 1080, height: 672 }

const newsMedia: Partial<Record<NewsStory, StoryMedia>> = {
  longi: {
    cover: windFarm,
    photos: [windFarm, { src: '/content/news/longi/handshake.jpg', width: 899, height: 674 }],
    video: { src: '/content/news/longi/visit.mp4', poster: '/content/news/longi/visit-poster.jpg' },
  },
}

type Fact = { value: string; text: string }

function VideoPlayer({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const start = () => {
    setStarted(true)
    void video.current?.play()
  }
  return (
    <figure className={styles.mediaVideo}>
      <video ref={video} controls={started} playsInline preload="none" poster={poster} aria-label={label}>
        <source src={src} type="video/mp4" />
      </video>
      {!started && (
        <button type="button" className={styles.playButton} onClick={start} aria-label={label}>
          <span aria-hidden="true"><PlayIcon /></span>
        </button>
      )}
    </figure>
  )
}
type Section = { title: string; text: string[] }

function NewsGrid({ language, heading: Heading }: { language: Language; heading: 'h2' | 'h3' }) {
  const { t } = useTranslation()

  return (
    <div className={styles.grid}>
      {newsStories.map(story => (
        <article key={story} className={styles.card}>
          <Link to={newsArticleRoute(language, story)} className={styles.cardLink}>
            {newsMedia[story]?.cover ? (
              <div className={styles.coverPanel}>
                <img src={newsMedia[story].cover.src} alt="" width={newsMedia[story].cover.width} height={newsMedia[story].cover.height} loading="lazy" />
                <span className={styles.coverLogo}><img src={newsLogos[story]} alt="" /></span>
              </div>
            ) : (
              <div className={styles.logoPanel}>
                <img className={story === 'tongsheng' ? styles.emblem : undefined} src={newsLogos[story]} alt="" loading="lazy" />
              </div>
            )}
            <div className={styles.cardText}>
              <Heading>{t(`news.items.${story}.title`)}</Heading>
              <p>{t(`news.items.${story}.summary`)}</p>
              <span className={styles.more}>{t('news.read')} <ArrowRightIcon /></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  )
}

export function HomeNews({ language }: { language: Language }) {
  const { t } = useTranslation()
  const titleId = useId()

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <Container>
        <div className={styles.sectionHeader}>
          <p className={styles.eyebrow}>{t('news.eyebrow')}</p>
          <h2 id={titleId}>{t('news.title')}</h2>
          <p className={styles.subtitle}>{t('news.subtitle')}</p>
        </div>
        <NewsGrid language={language} heading="h3" />
        <div className={styles.archiveRow}>
          <Link className={styles.archive} to={route(language, 'news')}>
            {t('news.all')} <ArrowRightIcon />
          </Link>
        </div>
      </Container>
    </section>
  )
}

export function NewsPage({ language, story }: { language: Language; story?: NewsStory }) {
  const { t } = useTranslation()

  if (!story) {
    return (
      <section className={styles.page}>
        <Container>
          <NewsGrid language={language} heading="h2" />
        </Container>
      </section>
    )
  }

  const key = `news.items.${story}`
  const paragraphs = t(`${key}.body`, { returnObjects: true }) as string[]
  const facts = t(`${key}.facts`, { returnObjects: true, defaultValue: [] }) as Fact[]
  const captions = t(`${key}.photos`, { returnObjects: true, defaultValue: [] }) as string[]
  const sections = t(`${key}.sections`, { returnObjects: true, defaultValue: [] }) as Section[]
  const media = newsMedia[story]
  return (
    <section className={styles.page}>
      <Container className={styles.storyLayout}>
        <article className={styles.story}>
          {paragraphs.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? styles.lead : undefined}>{paragraph}</p>
          ))}
          {Array.isArray(facts) && facts.length > 0 && (
            <ul className={styles.facts}>
              {facts.map(fact => (
                <li key={fact.value}><strong>{fact.value}</strong><span>{fact.text}</span></li>
              ))}
            </ul>
          )}
          {Array.isArray(sections) && sections.map(section => (
            <section key={section.title} className={styles.storySection}>
              <h2>{section.title}</h2>
              {section.text.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          {media && (media.photos.length > 0 || media.video) && (
            <div className={styles.mediaBlock}>
              <h2>{t(media.video ? 'news.media' : 'news.photos')}</h2>
              <div className={`${styles.mediaGrid} ${media.video ? styles.withVideo : ''}`}>
                {media.photos.map((photo, index) => (
                  <figure key={photo.src} className={styles.mediaPhoto}>
                    <img src={photo.src} alt={captions[index] ?? ''} width={photo.width} height={photo.height} loading="lazy" />
                    {captions[index] && <figcaption>{captions[index]}</figcaption>}
                  </figure>
                ))}
                {media.video && (
                  <VideoPlayer src={media.video.src} poster={media.video.poster} label={t(`${key}.videoCaption`)} />
                )}
              </div>
            </div>
          )}
        </article>
        <aside className={styles.aside}>
          <div className={styles.partnerCard}>
            <p className={styles.eyebrow}>{t('news.about')}</p>
            <img className={`${styles.partnerLogo} ${story === 'tongsheng' ? styles.emblem : ''}`} src={newsLogos[story]} alt="" />
            <h2>{t(`${key}.partnerName`)}</h2>
            <p>{t(`${key}.partnerText`)}</p>
          </div>
          <div className={styles.ctaCard}>
            <h2>{t('news.ctaTitle')}</h2>
            <p>{t('news.ctaText')}</p>
            <Link to={`${route(language, 'contacts')}#feedback`}>{t('news.ctaButton')} <ArrowRightIcon /></Link>
          </div>
          <Link className={styles.back} to={route(language, 'news')}><ArrowRightIcon /> {t('news.all')}</Link>
        </aside>
      </Container>
    </section>
  )
}

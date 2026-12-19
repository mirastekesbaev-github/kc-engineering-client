import { useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { newsArticleRoute, newsStories, route, type Language, type NewsStory } from '../shared/site'
import { ArrowRightIcon, Container, PlayIcon } from '../shared/ui'
import styles from './news.module.css'

// Only partner stories have a logo; the about page lists them as partners.
export const newsLogos: Partial<Record<NewsStory, string>> = {
  tongsheng: '/media/news/tongsheng.png',
  longi: '/media/news/longi.svg',
}

// natural: show the whole image (posters, infographics) instead of cropping it to 4:3.
type Photo = { src: string; width: number; height: number; natural?: boolean; hideCaption?: boolean }
type StoryMedia = { cover?: Photo & { position?: string }; photos: Photo[]; video?: { src: string; poster: string } }

const constructionRebar = { src: '/content/news/construction-materials/rebar.jpg', width: 1200, height: 1600, natural: true }
const constructionCollage = { src: '/content/news/construction-materials/conference-collage.jpg', width: 1536, height: 1024 }
const constructionConference = { src: '/content/news/construction-materials/conference-corrected.jpg', width: 1086, height: 1448, natural: true, hideCaption: true }
const real1Meeting = { src: '/content/news/real-1/meeting.jpg', width: 1448, height: 1086 }
const real1Infographic = { src: '/content/news/real-1/infographic.jpg', width: 1254, height: 1254, natural: true }
const astanaMeeting = { src: '/content/news/astana-procurement/meeting.jpg', width: 1411, height: 1600 }
const windFarm = { src: '/content/news/longi/wind-farm.jpg', width: 1080, height: 672 }
const tongshengMeeting = { src: '/content/news/tongsheng/handshake.jpg', width: 899, height: 674 }
const denisLi = { src: '/content/news/partnership/denis-li.jpg', width: 960, height: 1280 }

const ekaterina = { src: '/content/news/ekaterina/portrait.jpg', width: 890, height: 1338 }

// Stories told by a person from the company: the body is their quote, the side card shows them instead of a partner.
const newsAuthors: Partial<Record<NewsStory, Photo>> = {
  ekaterina,
  partnership: denisLi,
}

const newsMedia: Partial<Record<NewsStory, StoryMedia>> = {
  'construction-materials': {
    cover: { ...constructionCollage, position: 'center 10%' },
    photos: [constructionConference, constructionRebar],
  },
  'real-1': { cover: real1Meeting, photos: [real1Meeting, real1Infographic] },
  'astana-procurement': { cover: astanaMeeting, photos: [astanaMeeting] },
  ekaterina: { cover: ekaterina, photos: [] },
  partnership: { cover: denisLi, photos: [] },
  tongsheng: {
    cover: tongshengMeeting,
    photos: [tongshengMeeting],
    video: { src: '/content/news/tongsheng/cipp.mp4', poster: '/content/news/tongsheng/cipp-poster.jpg' },
  },
  longi: {
    cover: windFarm,
    photos: [windFarm],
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

function NewsGrid({ language, heading: Heading, stories }: { language: Language; heading: 'h2' | 'h3'; stories: readonly NewsStory[] }) {
  const { t } = useTranslation()

  return (
    <div className={styles.grid}>
      {stories.map(story => (
        <article key={story} className={styles.card}>
          <Link to={newsArticleRoute(language, story)} className={styles.cardLink}>
            {newsMedia[story]?.cover ? (
              <div className={styles.coverPanel}>
                <img
                  className={story === 'ekaterina' ? styles.portrait : undefined}
                  src={newsMedia[story].cover.src}
                  alt=""
                  width={newsMedia[story].cover.width}
                  height={newsMedia[story].cover.height}
                  style={{ objectPosition: newsMedia[story].cover.position }}
                  loading="lazy"
                />
                {newsLogos[story] && (
                  <span className={styles.coverLogo}>
                    {story === 'tongsheng' ? (
                      <><img className={styles.coverEmblem} src="/media/news/tongsheng-emblem.png" alt="" width="96" height="96" />Tongsheng</>
                    ) : <img className={story === 'longi' ? styles.longiLogo : undefined} src={newsLogos[story]} alt="" />}
                  </span>
                )}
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
        <NewsGrid language={language} heading="h3" stories={newsStories.slice(0, 6)} />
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
          <NewsGrid language={language} heading="h2" stories={newsStories} />
        </Container>
      </section>
    )
  }

  const key = `news.items.${story}`
  const paragraphs = t(`${key}.body`, { returnObjects: true }) as string[]
  const bio = t(`${key}.bio`, { returnObjects: true, defaultValue: [] }) as string[]
  const facts = t(`${key}.facts`, { returnObjects: true, defaultValue: [] }) as Fact[]
  const captions = t(`${key}.photos`, { returnObjects: true, defaultValue: [] }) as string[]
  const sections = t(`${key}.sections`, { returnObjects: true, defaultValue: [] }) as Section[]
  const media = newsMedia[story]
  const author = newsAuthors[story]
  const logo = newsLogos[story]
  const partnerName = t(`${key}.partnerName`, { defaultValue: '' })
  return (
    <section className={styles.page}>
      <Container className={styles.storyLayout}>
        <article className={styles.story}>
          {bio.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? styles.lead : undefined}>{paragraph}</p>
          ))}
          {author ? (
            <figure className={styles.quote}>
              <blockquote>
                {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </blockquote>
              <figcaption>
                <strong>{t(`${key}.authorName`)}</strong>
                <span>{t(`${key}.authorRole`)}</span>
              </figcaption>
            </figure>
          ) : paragraphs.map((paragraph, index) => (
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
              <div className={`${styles.mediaGrid} ${media.video ? styles.withVideo : ''} ${media.photos.length === 1 ? styles.singlePhoto : ''}`}>
                {media.photos.map((photo, index) => (
                  <figure key={photo.src} className={photo.natural ? `${styles.mediaPhoto} ${styles.natural}` : styles.mediaPhoto}>
                    <img src={photo.src} alt={captions[index] ?? ''} width={photo.width} height={photo.height} loading="lazy" />
                    {!photo.hideCaption && captions[index] && <figcaption>{captions[index]}</figcaption>}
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
          {author ? (
            <div className={styles.partnerCard}>
              <p className={styles.eyebrow}>{t('news.author')}</p>
              <div className={styles.authorPhotoFrame}>
                <img className={story === 'ekaterina' ? `${styles.authorPhoto} ${styles.portrait}` : styles.authorPhoto} src={author.src} alt="" width={author.width} height={author.height} />
              </div>
              <h2>{t(`${key}.authorName`)}</h2>
              <p>{t(`${key}.authorText`)}</p>
            </div>
          ) : partnerName && (
            <div className={styles.partnerCard}>
              <p className={styles.eyebrow}>{t('news.about')}</p>
              {logo && <img className={`${styles.partnerLogo} ${story === 'tongsheng' ? styles.emblem : ''}`} src={logo} alt="" />}
              <h2>{partnerName}</h2>
              <p>{t(`${key}.partnerText`)}</p>
            </div>
          )}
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

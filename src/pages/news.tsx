import { useId } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { newsArticleRoute, newsStories, route, type Language, type NewsStory } from '../shared/site'
import { ArrowRightIcon, Container } from '../shared/ui'
import styles from './news.module.css'

export const newsLogos = {
  tongsheng: '/media/news/tongsheng.png',
  longi: '/media/news/longi.svg',
} satisfies Record<NewsStory, string>

function NewsGrid({ language, heading: Heading }: { language: Language; heading: 'h2' | 'h3' }) {
  const { t } = useTranslation()

  return (
    <div className={styles.grid}>
      {newsStories.map(story => (
        <article key={story} className={styles.card}>
          <Link to={newsArticleRoute(language, story)} className={styles.cardLink}>
            <div className={styles.logoPanel}>
              <img className={story === 'tongsheng' ? styles.emblem : undefined} src={newsLogos[story]} alt="" loading="lazy" />
            </div>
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
  return (
    <section className={styles.page}>
      <Container>
        <article className={styles.story}>
          <img className={`${styles.storyLogo} ${story === 'tongsheng' ? styles.emblem : ''}`} src={newsLogos[story]} alt="" />
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </article>
      </Container>
    </section>
  )
}

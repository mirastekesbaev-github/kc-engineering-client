import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { directionMedia, directions, route, type Language } from '../shared/site'
import { ArrowRightIcon, ChevronRightIcon } from '../shared/ui'
import { VisitBanner } from './visit-banner'
import styles from './hero-slider.module.css'

const slides = ['visit', ...directions] as const
const swipeDistance = 40

export function HeroSlider({ language, onVisitApply }: { language: Language; onVisitApply: () => void }) {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const previousActive = useRef(active)
  const swipeStart = useRef<number | null>(null)
  const swiped = useRef(false)

  const show = (index: number) => setActive((index + slides.length) % slides.length)

  useLayoutEffect(() => {
    const previous = previousActive.current
    previousActive.current = active
    if (previous === active || (previous !== 0 && active !== 0) || !stage.current) return

    const top = stage.current.getBoundingClientRect().top
    const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
    if (top < headerBottom) stage.current.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [active])


  return (
    <section
      className={styles.slider}
      aria-roledescription={t('home.slider.carousel')}
      aria-label={t('home.slider.label')}
    >
      <div
        ref={stage}
        className={styles.stage}
        onPointerDown={event => {
          swipeStart.current = event.clientX
          swiped.current = false
        }}
        onPointerCancel={() => { swipeStart.current = null }}
        onPointerUp={event => {
          if (swipeStart.current === null) return
          const distance = event.clientX - swipeStart.current
          swipeStart.current = null
          swiped.current = Math.abs(distance) >= swipeDistance
          if (swiped.current) show(active + (distance < 0 ? 1 : -1))
        }}
        onClickCapture={event => {
          if (!swiped.current) return
          swiped.current = false
          event.preventDefault()
          event.stopPropagation()
        }}
      >
        {slides.map((slide, index) => {
          const offset = ((index - active + slides.length + 3) % slides.length) - 3
          const visit = slide === 'visit'
          const title = t(visit ? 'home.visit.title' : 'home.directions.' + slide + '.title')
          const image = visit ? '/content/home/visit-delegation.webp' : directionMedia[slide].replace(/\.svg$/, '-slide.svg')
          return (
            <div
              key={slide}
              className={visit ? `${styles.slide} ${styles.visitSlide}` : styles.slide}
              data-offset={offset}
              role="group"
              aria-roledescription={t('home.slider.item')}
              aria-label={t('home.slider.slide', { number: index + 1, total: slides.length }) + ': ' + title}
              aria-hidden={offset !== 0}
              onClick={() => offset !== 0 && show(index)}
            >
              <img
                src={image}
                alt=""
                width="1280"
                height="720"
                draggable={false}
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
              {offset === 0 && (visit ? (
                <VisitBanner language={language} onApply={onVisitApply} />
              ) : (
                <div className={styles.overlay}>
                  <div>
                    <p className={styles.kicker}>{t('nav.sectors')}</p>
                    <h2>{title}</h2>
                  </div>
                  <div className={styles.details}>
                    <Link className={styles.cta} to={route(language, slide)}>
                      {t('home.directionMore')} <ArrowRightIcon />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )
        })}
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          className={`${styles.control} ${styles.previous}`}
          aria-label={t('home.slider.previous')}
          onClick={() => show(active - 1)}
        >
          <ChevronRightIcon />
        </button>
        <div className={styles.dots}>
          {slides.map((slide, index) => (
            <button
              key={slide}
              type="button"
              className={styles.dot}
              aria-label={t('home.slider.slide', { number: index + 1, total: slides.length })}
              aria-current={index === active}
              onClick={() => show(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.control}
          aria-label={t('home.slider.next')}
          onClick={() => show(active + 1)}
        >
          <ChevronRightIcon />
        </button>
      </div>
    </section>
  )
}

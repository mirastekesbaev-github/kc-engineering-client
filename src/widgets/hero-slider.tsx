import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { sectors } from '../shared/site'
import { PauseIcon, PlayIcon } from '../shared/ui'
import styles from './hero-slider.module.css'

const slides = ['city', ...sectors] as const
const autoplayDelay = 4000
const swipeDistance = 40

export function HeroSlider() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [holding, setHolding] = useState(false)
  const swipeStart = useRef<number | null>(null)
  const swiped = useRef(false)

  useEffect(() => {
    if (paused || holding) return
    const timer = setTimeout(() => setActive(current => (current + 1) % slides.length), autoplayDelay)
    return () => clearTimeout(timer)
  }, [active, paused, holding])

  const show = (index: number) => setActive((index + slides.length) % slides.length)

  return (
    <section
      className={styles.slider}
      aria-roledescription="carousel"
      aria-label={t('home.slider.label')}
      onPointerEnter={event => event.pointerType === 'mouse' && setHolding(true)}
      onPointerLeave={event => event.pointerType === 'mouse' && setHolding(false)}
      onFocus={event => event.target.matches(':focus-visible') && setHolding(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHolding(false)
      }}
    >
      <div
        className={styles.stage}
        onPointerDown={event => { swipeStart.current = event.clientX }}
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
          event.stopPropagation()
        }}
      >
        {slides.map((slide, index) => {
          const offset = ((index - active + slides.length + 2) % slides.length) - 2
          return (
            <div
              key={slide}
              className={styles.slide}
              data-offset={offset}
              role="group"
              aria-roledescription="slide"
              aria-label={t('home.slider.slide', { number: index + 1, total: slides.length })}
              aria-hidden={offset !== 0}
              onClick={() => offset !== 0 && show(index)}
            >
              <img
                src={`/media/${slide}.jpg`}
                alt={slide === 'city' ? t('home.slider.city') : t(`sectors.${slide}.name`)}
                width="1536"
                height="1024"
                draggable={false}
                fetchPriority={index === 0 ? 'high' : 'low'}
              />
            </div>
          )
        })}
      </div>
      <div className={styles.controls}>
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
          className={styles.toggle}
          aria-label={t(paused ? 'home.slider.play' : 'home.slider.pause')}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </section>
  )
}

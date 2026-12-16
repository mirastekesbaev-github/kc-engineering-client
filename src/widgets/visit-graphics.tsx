import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './visit-graphics.module.css'

const kazakhstanFlag = '/media/home/visit-flag-kz.webp'
const chinaFlag = '/media/home/visit-flag-cn.avif'

export function VisitFlags({ className, animated = false }: { className: string; animated?: boolean }) {
  return (
    <span className={animated ? `${className} ${styles.animatedFlags}` : className} aria-hidden="true">
      <img src={kazakhstanFlag} alt="" width="144" height="82" />
      <img src={chinaFlag} alt="" width="740" height="390" />
    </span>
  )
}

const fabricWidth = 160
const fabricHeight = 104
const strips = 40
const stripWidth = fabricWidth / strips

function FabricFlag({ src, playing, phase }: { src: string; playing: boolean; phase: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const image = imageRef.current
    const context = canvas?.getContext('2d')
    if (!playing || !canvas || !image || !context) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    function draw(time: number) {
      if (!context || !image?.naturalWidth) return

      const height = fabricWidth * image.naturalHeight / image.naturalWidth
      const sourceWidth = image.naturalWidth / strips
      const top = (fabricHeight - height) / 2
      context.clearRect(0, 0, fabricWidth, fabricHeight)

      for (let index = 0; index < strips; index++) {
        const progress = (index + .5) / strips
        const wave = progress * 14 - time * .004 + phase
        const lift = Math.sin(wave) * progress * 6 + Math.sin(wave * .5) * progress * 2
        const depth = height * (1 - (Math.cos(wave) + 1) * progress * .045)
        const x = index * stripWidth
        const y = top + lift + (height - depth) / 2
        const light = Math.cos(wave - .7) * progress * .28

        context.drawImage(image, index * sourceWidth, 0, sourceWidth, image.naturalHeight, x, y, stripWidth, depth)
        context.fillStyle = light < 0 ? `rgba(5, 18, 37, ${-light})` : `rgba(255, 246, 221, ${light})`
        context.fillRect(x, y, stripWidth, depth)
      }

      frame = requestAnimationFrame(draw)
    }

    function syncAnimation() {
      if (!canvas || !image) return
      cancelAnimationFrame(frame)
      delete canvas.dataset.ready
      if (motion.matches || !image.naturalWidth) return
      draw(performance.now())
      canvas.dataset.ready = ''
    }

    image.addEventListener('load', syncAnimation)
    motion.addEventListener('change', syncAnimation)
    syncAnimation()

    return () => {
      cancelAnimationFrame(frame)
      delete canvas.dataset.ready
      image.removeEventListener('load', syncAnimation)
      motion.removeEventListener('change', syncAnimation)
    }
  }, [playing, phase])

  return (
    <span className={styles.fabricFlag}>
      <canvas ref={canvasRef} width={fabricWidth} height={fabricHeight} />
      <img ref={imageRef} src={src} alt="" />
    </span>
  )
}

export function ConsortiumBrand({
  className, flagsClassName, fabric = false, playing = false,
}: { className: string; flagsClassName: string; fabric?: boolean; playing?: boolean }) {
  const { t } = useTranslation()

  return (
    <div className={className}>
      {fabric ? (
        <span className={flagsClassName} aria-hidden="true">
          <FabricFlag src={kazakhstanFlag} playing={playing} phase={0} />
          <FabricFlag src={chinaFlag} playing={playing} phase={1.9} />
        </span>
      ) : <VisitFlags className={flagsClassName} animated />}
      <p><strong>KZ–CHINA ENGINEERING</strong><span>{t('home.visit.banner.consortium')}</span></p>
    </div>
  )
}

export function TransferIcon() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 10 2-5h12l2 5m-16 0h16a1 1 0 0 1 1 1v6H3v-6a1 1 0 0 1 1-1Zm1 7v2m14-2v2M6 13h2m8 0h2" /></svg>
}

export function CalendarIcon() {
  return <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2m3 0h1M7 17h2m3 0h2" /></svg>
}

export function HandshakeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m2 13 5-7 5 3-5 8-5-4Zm28 0-5-7-5 3 5 8 5-4ZM11 9l4 1 3-1 4 3m-2 1-4 3a2 2 0 0 1-3-2l3-4m5 3 5 5a2 2 0 0 1-2 3l-2-2m-1 0 2 2a2 2 0 0 1-2 3l-2-2m0 1 1 1a2 2 0 0 1-3 2l-2-2m-7-8 2 2m0 0 2-1a2 2 0 0 1 2 3l-2 1a2 2 0 0 1-2-3Zm3 3 2-1a2 2 0 0 1 2 3l-2 1a2 2 0 0 1-2-3Z" />
    </svg>
  )
}

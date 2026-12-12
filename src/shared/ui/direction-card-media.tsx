import { useTranslation } from 'react-i18next'
import type { Direction } from '../site'
import styles from './direction-card-media.module.css'

export function DirectionCardMedia({ direction, size }: { direction: Direction; size: 'mini' | 'medium' }) {
  const { t } = useTranslation()
  const mini = size === 'mini'
  const pipeline = direction === 'pipelines'
  const key = direction === 'cables' ? 'home.directions.cables' : `sectors.${direction}`
  const title = t(direction === 'cooling' ? 'sectors.cooling.cardTitle' : `${key}.name`)

  return (
    <span className={`${styles.media} ${mini ? styles.mini : styles.medium}`}>
      <img
        src={`/media/${direction}/${pipeline ? 'cipp' : direction}-card-${size}.webp`}
        alt=""
        width={mini ? 640 : 1140}
        height={mini ? 400 : 600}
        loading="lazy"
      />
      <span className={styles.caption}>
        <strong>{title}</strong>
        <span className={pipeline ? undefined : styles.technology}>{t(`${key}.cardNote`)}</span>
        {pipeline && <span className={styles.technology}>CIPP / UV-CIPP</span>}
      </span>
    </span>
  )
}

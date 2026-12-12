import type { CSSProperties } from 'react'
import styles from './blueprint-backdrop.module.css'

const pulses = [
  { axis: 'x', line: 3, duration: 9, delay: -2 },
  { axis: 'x', line: 8, duration: 12, delay: -7, tone: 'amber' },
  { axis: 'x', line: 13, duration: 10, delay: -4 },
  { axis: 'x', line: 19, duration: 11, delay: -9 },
  { axis: 'y', line: 12, duration: 8, delay: -1 },
  { axis: 'y', line: 28, duration: 11, delay: -6 },
  { axis: 'y', line: 40, duration: 9.5, delay: -3, tone: 'amber' },
] as const

export function BlueprintBackdrop({ animated = false }: { animated?: boolean }) {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <span className={styles.glow} />
      <span className={styles.glow} />
      {animated && pulses.map(pulse => (
        <span
          key={`${pulse.axis}${pulse.line}`}
          className={styles.pulse}
          data-axis={pulse.axis}
          data-tone={'tone' in pulse ? pulse.tone : undefined}
          style={{ '--line': pulse.line, '--duration': `${pulse.duration}s`, '--delay': `${pulse.delay}s` } as CSSProperties}
        />
      ))}
    </div>
  )
}

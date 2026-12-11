import type { ReactNode } from 'react'
import type { Direction } from '../shared/site'

const drawings = {
  pipelines: (
    <>
      <path d="M8 8h15c3 0 5 3.6 5 8s-2 8-5 8H8" />
      <ellipse cx="8" cy="16" rx="5" ry="8" />
      <ellipse cx="8" cy="16" rx="2.4" ry="4.6" stroke="#a96800" />
      <path d="M13 16h15" stroke="#a96800" />
    </>
  ),
  power: (
    <>
      <path d="M9 28 14 4h4l5 24M5 12h22M8 19h16M7 12v3m18-3v3" />
      <path d="m12 12 8 7m0-7-8 7m-1 0 11 8m-1-8-11 8" />
      <path d="M3 28h26" stroke="#a96800" />
    </>
  ),
  facades: (
    <>
      <path d="M5 27V8l16-4v23H5Zm16-19 6 3v16h-6M5 14h16M5 20h16M13 6v21" />
      <path d="M15.5 15.5h3V18h-3z" stroke="#a96800" />
    </>
  ),
  cooling: (
    <>
      <rect x="3" y="7" width="26" height="18" rx="2.5" />
      <circle cx="13" cy="16" r="6" />
      <circle cx="13" cy="16" r="1.1" />
      <path d="M13 15c-2-2-1-3.2 0-3.7m1 5.2c2.8-.7 3.4.6 3.3 1.8m-5.2-1.5c-.8 2.7-2.2 2.6-3.3 2" />
      <path d="M23 12h2m-2 4h2m-2 4h2" stroke="#a96800" />
    </>
  ),
  cables: (
    <>
      <ellipse cx="9" cy="16" rx="5" ry="10" />
      <path d="M9 6h11c3 0 5 4.5 5 10s-2 10-5 10H9M14 11h6m-6 5h7m-7 5h6" />
      <circle cx="9" cy="16" r="1.6" />
      <path d="M24 21c0 5.5 4 3 4 7h2" stroke="#a96800" />
    </>
  ),
  chemicals: (
    <>
      <path d="M4 25V12a4 4 0 0 1 8 0v13M12 18h5v-6a4 4 0 0 1 8 0v13M21 8V4h6v13h2v8M3 27h26M6 17h4m9 2h4" />
      <path d="M15 7h3m-1.5-1.5v3" stroke="#a96800" />
    </>
  ),
} satisfies Record<Direction, ReactNode>

export function DirectionIcon({ direction }: { direction: Direction }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[direction]}
    </svg>
  )
}

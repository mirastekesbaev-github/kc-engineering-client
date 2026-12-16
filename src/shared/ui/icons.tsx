import type { SVGProps } from 'react'

function StrokeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  )
}

export function ChevronDownIcon() {
  return <StrokeIcon><path d="m6 9 6 6 6-6" /></StrokeIcon>
}

export function MenuIcon() {
  return <StrokeIcon><path d="M4 6h16M4 12h16M4 18h16" /></StrokeIcon>
}

export function CloseIcon() {
  return <StrokeIcon><path d="M18 6 6 18M6 6l12 12" /></StrokeIcon>
}

export function GlobeIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20" />
    </StrokeIcon>
  )
}

export function CheckIcon() {
  return <StrokeIcon><path d="M20 6 9 17l-5-5" /></StrokeIcon>
}

export function PauseIcon() {
  return <StrokeIcon><path d="M9 5v14M15 5v14" /></StrokeIcon>
}

export function PlayIcon() {
  return <StrokeIcon><path d="M7 4.5v15L19 12Z" /></StrokeIcon>
}

export function HomeIcon() {
  return <StrokeIcon><path d="M3 10.5 12 3l9 7.5M5 9v12h14V9" /></StrokeIcon>
}

export function ChevronRightIcon() {
  return <StrokeIcon><path d="m9 18 6-6-6-6" /></StrokeIcon>
}

export function MapPinIcon() {
  return (
    <StrokeIcon>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </StrokeIcon>
  )
}

// a handset with an incoming arrow: "call me back"
export function PhoneCallbackIcon() {
  return (
    <StrokeIcon>
      <path d="M16 2v6h6" />
      <path d="m22 2-6 6" />
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </StrokeIcon>
  )
}

export function PhoneIcon() {
  return <StrokeIcon><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /></StrokeIcon>
}

export function MailIcon() {
  return (
    <StrokeIcon>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </StrokeIcon>
  )
}

export function ClockIcon() {
  return (
    <StrokeIcon>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </StrokeIcon>
  )
}

export function SendIcon() {
  return <StrokeIcon><path d="m22 2-11 11M22 2l-7 20-4-9-9-4Z" /></StrokeIcon>
}

export function ArrowRightIcon() {
  return <StrokeIcon><path d="M5 12h14M12 5l7 7-7 7" /></StrokeIcon>
}

export function PlaneIcon() {
  return <StrokeIcon><path d="M17 21v-8l4 1.5V12l-4-3V5a2 2 0 0 0-4 0v4l-4 3v2.5l4-1.5v8l2-1z" /><path d="M3 6h4M5 4v4" /></StrokeIcon>
}

export function BedIcon() {
  return <StrokeIcon><path d="M3 18v-7m18 7v-6a2 2 0 0 0-2-2H9v6m-6 0h18" /><circle cx="6" cy="12" r="2" /></StrokeIcon>
}

export function FactoryIcon() {
  return (
    <StrokeIcon>
      <path d="M3 21V10l6 3v-3l6 3V6h4l2 15H3z" pathLength="1" />
      <path d="M7 17h1m3 0h1m3 0h1" pathLength="1" />
    </StrokeIcon>
  )
}

export function LanguagesIcon() {
  return <StrokeIcon><path d="M3 5h12M9 3v2m4 0c-1 5-4 8-9 10m2-7c1 3 3 5 6 7m2 6 4-9 4 9m-7-2h6" /></StrokeIcon>
}

export function LayersIcon() {
  return (
    <StrokeIcon>
      <path d="m12 2 10 5-10 5L2 7Z" pathLength="1" />
      <path d="m2 12 10 5 10-5" pathLength="1" />
      <path d="m2 17 10 5 10-5" pathLength="1" />
    </StrokeIcon>
  )
}

export function RouteIcon() {
  return (
    <StrokeIcon>
      <circle cx="6" cy="19" r="3" pathLength="1" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" pathLength="1" />
      <circle cx="18" cy="5" r="3" pathLength="1" />
    </StrokeIcon>
  )
}

export function UserCheckIcon() {
  return (
    <StrokeIcon>
      <circle cx="9" cy="7" r="4" pathLength="1" />
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" pathLength="1" />
      <path d="m16 11 2 2 4-4" pathLength="1" />
    </StrokeIcon>
  )
}

export function ShieldCheckIcon() {
  return (
    <StrokeIcon>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" pathLength="1" />
      <path d="m9 12 2 2 4-4" pathLength="1" />
    </StrokeIcon>
  )
}

export function AwardIcon() {
  return <StrokeIcon><circle cx="12" cy="8" r="6" /><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" /></StrokeIcon>
}

export function LightbulbIcon() {
  return (
    <StrokeIcon>
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" pathLength="1" />
      <path d="M9 18h6M10 22h4" pathLength="1" />
    </StrokeIcon>
  )
}

export function ScaleIcon() {
  return (
    <StrokeIcon>
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </StrokeIcon>
  )
}

export function CameraIcon() {
  return (
    <StrokeIcon>
      <path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </StrokeIcon>
  )
}

export function FlameIcon() {
  return (
    <StrokeIcon>
      <path d="M12 3c.5 3 2.5 4.5 4 6.5A6 6 0 1 1 6 12c0-1.7.8-3 2-4 0 1.5.7 2.6 2 3 0-3 1-5.6 2-8Z" />
    </StrokeIcon>
  )
}

const sunRays = [
  'M12 4V2', 'M17.7 6.3l1.4-1.4', 'M20 12h2', 'M17.7 17.7l1.4 1.4',
  'M12 20v2', 'M6.3 17.7l-1.4 1.4', 'M4 12H2', 'M6.3 6.3 4.9 4.9',
]

export function SunIcon() {
  return (
    <StrokeIcon data-icon="sun">
      <circle cx="12" cy="12" r="4" pathLength="1" transform="rotate(-90 12 12)" />
      {sunRays.map(ray => <path key={ray} d={ray} pathLength="1" />)}
    </StrokeIcon>
  )
}

export function WindIcon() {
  return (
    <StrokeIcon data-icon="wind">
      <path d="M3 8h12a2.5 2.5 0 1 0-2.5-2.5" pathLength="1" />
      <path d="M2 12h17a2.5 2.5 0 1 1-2.5 2.5" pathLength="1" />
      <path d="M3 16h8a2.5 2.5 0 1 1-2.5 2.5" pathLength="1" />
    </StrokeIcon>
  )
}

export function BatteryIcon() {
  return (
    <StrokeIcon>
      <rect x="3" y="6" width="16" height="12" rx="2" pathLength="1" />
      <path d="M22 10v4m-10-5-3 3h4l-3 3" pathLength="1" />
    </StrokeIcon>
  )
}

export function LeafIcon() {
  return (
    <StrokeIcon data-icon="leaf">
      <path d="M20 4c-8 0-14 3-14 9a5 5 0 0 0 5 5c6 0 9-6 9-14Z" pathLength="1" />
      <path d="M4 20l8-8" pathLength="1" />
    </StrokeIcon>
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

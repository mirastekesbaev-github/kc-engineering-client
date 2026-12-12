export function VisitFlags({ className }: { className: string }) {
  return (
    <span className={className} aria-hidden="true">
      <img src="/media/home/visit-flag-kz.webp" alt="" width="144" height="82" />
      <img src="/media/home/visit-flag-cn.avif" alt="" width="740" height="390" />
    </span>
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

import { useEffect, useId, useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode, type RefObject } from 'react'
import { ChevronDownIcon, CloseIcon } from './icons'
import styles from './ui.module.css'

export * from './icons'

export function Container({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={`${styles.container} ${className}`} {...props} />
}

export function Card({ className = '', ...props }: ComponentPropsWithoutRef<'article'>) {
  return <article className={`${styles.card} ${className}`} {...props} />
}

export function ActionLink(props: ComponentPropsWithoutRef<'a'>) {
  return <a {...props} className={styles.action} />
}

export function NumberField({
  label, unit, value, onChange, max, integer = false,
}: {
  label: string
  unit?: string
  value: string
  onChange: (value: string) => void
  max: number
  integer?: boolean
}) {
  const unitId = useId()

  return (
    <label className={styles.field}>
      <span id={`${unitId}-label`}>{label}</span>
      <span className={styles.inputRow}>
        <input
          type="number"
          inputMode={integer ? 'numeric' : 'decimal'}
          min={0}
          max={max}
          step={integer ? 1 : 'any'}
          aria-labelledby={`${unitId}-label`}
          aria-describedby={unit ? unitId : undefined}
          value={value}
          onChange={event => onChange(event.currentTarget.value)}
          onBlur={() => {
            if (value === '') return
            const bounded = Math.min(Math.max(Number(value), 0), max)
            const normalized = String(integer ? Math.round(bounded) : bounded)
            if (normalized !== value) onChange(normalized)
          }}
        />
        {unit && <span id={unitId}>{unit}</span>}
      </span>
    </label>
  )
}

export function ActionButton(props: ComponentPropsWithoutRef<'button'>) {
  return <button type="button" {...props} className={styles.action} />
}

export function PrimaryButton({ className = '', ...props }: ComponentPropsWithoutRef<'button'>) {
  return <button type="button" {...props} className={`${styles.primary} ${className}`} />
}

export function useExitAnimation(open: boolean, ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(open)

  if (open && !visible) setVisible(true)

  useEffect(() => {
    const element = ref.current
    if (open || !element) return
    const animations = element.getAnimations()
    if (animations.length === 0) {
      setVisible(false)
      return
    }

    let cancelled = false
    void Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      if (!cancelled) setVisible(false)
    })
    return () => { cancelled = true }
  }, [open, ref])

  return { visible: open || visible, closing: !open && visible }
}

const panelOpening = { duration: 200, easing: 'cubic-bezier(.2, .75, .3, 1)' }
const panelClosing = { duration: 160, easing: 'ease-in' }

export function Dropdown({
  label, ariaLabel, className = '', triggerClassName = '', children,
}: {
  label: ReactNode
  ariaLabel?: string
  className?: string
  triggerClassName?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const panelId = useId()

  useLayoutEffect(() => {
    const element = panel.current
    if (!element || element.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const running = element.getAnimations()
    const style = getComputedStyle(element)
    const current = { height: style.height, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom, opacity: style.opacity }
    running.forEach(animation => animation.cancel())
    const timing = open ? panelOpening : { ...panelClosing, fill: 'forwards' as const }

    if (style.position === 'static') {
      const collapsed = { height: '0px', paddingTop: '0px', paddingBottom: '0px', opacity: 0 }
      const expanded = { height: `${element.scrollHeight}px`, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom, opacity: 1 }
      element.style.overflow = 'hidden'
      element
        .animate(open ? [running.length > 0 ? current : collapsed, expanded] : [current, collapsed], timing)
        .addEventListener('finish', () => element.style.removeProperty('overflow'))
      return
    }

    const shown = { opacity: 1, transform: 'none' }
    element.animate(
      open
        ? [{ opacity: 0, transform: 'translateY(-6px) scale(.98)' }, shown]
        : [shown, { opacity: 0, transform: 'translateY(-4px) scale(.985)' }],
      timing,
    )
  }, [open])

  const { visible, closing } = useExitAnimation(open, panel)

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('click', closeOutside)
    return () => document.removeEventListener('click', closeOutside)
  }, [open])

  return (
    <div
      ref={root}
      className={`${styles.dropdown} ${className}`}
      onKeyDown={event => {
        if (event.key !== 'Escape' || !open) return
        setOpen(false)
        trigger.current?.focus()
      }}
    >
      <button
        ref={trigger}
        type="button"
        className={`${styles.dropdownTrigger} ${triggerClassName}`}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={ariaLabel}
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDownIcon />
      </button>
      <div
        ref={panel}
        id={panelId}
        className={styles.dropdownPanel}
        hidden={!visible}
        data-closing={closing}
        onClick={event => {
          if ((event.target as Element).closest('a')) setOpen(false)
        }}
      >
        {children}
      </div>
    </div>
  )
}

export function Modal({
  open, onClose, title, closeLabel, children,
}: {
  open: boolean
  onClose: () => void
  title: string
  closeLabel: string
  children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [visible, setVisible] = useState(open)
  const titleId = useId()

  if (open && !visible) setVisible(true)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open) {
      if (!element.open) element.showModal()
      return
    }
    if (!element.open) return

    const animations = element.getAnimations()
    if (animations.length === 0) {
      element.close()
      return
    }

    let cancelled = false
    void Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      if (!cancelled) element.close()
    })
    return () => { cancelled = true }
  }, [open])

  return (
    <dialog
      ref={dialog}
      className={styles.modal}
      data-closing={!open && visible}
      aria-labelledby={titleId}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClose={event => {
        if (!event.currentTarget.open) setVisible(false)
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {(open || visible) && (
        <div className={styles.modalBody}>
          <div className={styles.modalHeader}>
            <h2 id={titleId}>{title}</h2>
            <button type="button" className={styles.modalClose} aria-label={closeLabel} onClick={onClose}>
              <CloseIcon />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  )
}

export function TextField({ label, error, ...props }: { label: string; error?: string } & ComponentPropsWithoutRef<'input'>) {
  const errorId = useId()
  return (
    <label className={styles.field}>
      {label}
      <input
        className={styles.control}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && <span id={errorId} className={styles.error}>{error}</span>}
    </label>
  )
}

export function TextArea({ label, ...props }: { label: string } & ComponentPropsWithoutRef<'textarea'>) {
  return (
    <label className={styles.field}>
      {label}
      <textarea className={styles.control} {...props} />
    </label>
  )
}

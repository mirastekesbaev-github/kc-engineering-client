import { useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type KeyboardEvent, type ReactNode, type RefObject } from 'react'
import { CheckIcon, ChevronDownIcon, CloseIcon } from './icons'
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

export function Dropdown({
  label, ariaLabel, className = '', triggerClassName = '', panelRef, hoverMediaQuery, children,
}: {
  label: ReactNode
  ariaLabel?: string
  className?: string
  triggerClassName?: string
  panelRef?: RefObject<HTMLDivElement | null>
  hoverMediaQuery?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const hoverCloseTimer = useRef<number | undefined>(undefined)
  const hoveredByMouse = useRef(false)
  const panelId = useId()

  useEffect(() => () => window.clearTimeout(hoverCloseTimer.current), [])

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
      onPointerEnter={event => {
        if (event.pointerType !== 'mouse' || !hoverMediaQuery || !window.matchMedia(hoverMediaQuery).matches) return
        window.clearTimeout(hoverCloseTimer.current)
        hoveredByMouse.current = true
        setOpen(true)
      }}
      onPointerLeave={event => {
        if (event.pointerType !== 'mouse' || !hoveredByMouse.current) return
        hoveredByMouse.current = false
        window.clearTimeout(hoverCloseTimer.current)
        hoverCloseTimer.current = window.setTimeout(() => setOpen(false), 180)
      }}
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
        onClick={event => setOpen(current => (event.detail > 0 && hoveredByMouse.current) || !current)}
      >
        {label}
        <ChevronDownIcon />
      </button>
      <div
        id={panelId}
        ref={panelRef}
        className={styles.dropdownPanel}
        data-open={open}
        inert={!open}
        onClick={event => {
          if ((event.target as Element).closest('a')) setOpen(false)
        }}
      >
        <div>{children}</div>
      </div>
    </div>
  )
}

export function Modal({
  open, onClose, title, closeLabel, children, className = '',
}: {
  open: boolean
  onClose: () => void
  title: string
  closeLabel: string
  children: ReactNode
  className?: string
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
      className={`${styles.modal} ${className}`}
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

export function SelectField({
  label, name, options, defaultValue, className = '',
}: {
  label: string
  name: string
  options: readonly { value: string; label: string }[]
  defaultValue?: string
  className?: string
}) {
  const [value, setValue] = useState(defaultValue ?? options[0]?.value ?? '')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const id = useId()
  const labelId = `${id}-label`
  const listId = `${id}-list`
  const selected = Math.max(options.findIndex(option => option.value === value), 0)

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  function show() {
    setActive(selected)
    setOpen(true)
  }

  function choose(index: number) {
    setValue(options[index].value)
    setOpen(false)
    trigger.current?.focus()
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last,
    }
    if (event.key in moves) {
      event.preventDefault()
      if (open) setActive(moves[event.key])
      else show()
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (open) choose(active)
      else show()
    } else if (event.key === 'Escape' && open) {
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div ref={root} className={`${styles.field} ${className}`}>
      <span id={labelId} onClick={() => trigger.current?.focus()}>{label}</span>
      <input type="hidden" name={name} value={value} />
      <button
        ref={trigger}
        type="button"
        role="combobox"
        className={`${styles.control} ${styles.selectTrigger}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelId}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        <span>{options[selected]?.label}</span>
        <ChevronDownIcon />
      </button>
      <ul ref={list} id={listId} role="listbox" aria-labelledby={labelId} className={styles.selectList} data-open={open}>
        {options.map((option, index) => (
          <li
            key={option.value}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === selected}
            data-active={open && index === active}
            onPointerMove={event => {
              if (event.pointerType !== 'touch') setActive(index)
            }}
            onPointerDown={event => event.preventDefault()}
            onClick={() => choose(index)}
          >
            {option.label}
            {index === selected && <CheckIcon />}
          </li>
        ))}
      </ul>
    </div>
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

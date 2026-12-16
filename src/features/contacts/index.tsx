import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { contacts, phoneHref, whatsappHref } from '../../shared/site'
import { Modal, PhoneCallbackIcon, PrimaryButton, SendIcon, TextArea, TextField, WhatsAppIcon } from '../../shared/ui'
import styles from './contacts.module.css'
import { usePhoneField } from './use-phone-field'

export function PhoneLink({ className = '' }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <a href={phoneHref} className={`${styles.phone} ${className}`}>
      <strong>{contacts.phone}</strong>
      <span>{t('contacts.hours')}</span>
    </a>
  )
}

export function WhatsAppLink() {
  const { t } = useTranslation()
  return (
    <a href={whatsappHref} className={styles.whatsapp} target="_blank" rel="noreferrer" aria-label={t('contacts.whatsapp')}>
      <WhatsAppIcon />
    </a>
  )
}

export function FeedbackButton({ className, iconOnly = false }: { className?: string; iconOnly?: boolean }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const label = t('feedback.callback')

  return (
    <>
      {iconOnly ? (
        <PrimaryButton className={className} onClick={() => setOpen(true)} aria-label={label} title={label}>
          <PhoneCallbackIcon />
        </PrimaryButton>
      ) : <PrimaryButton className={className} onClick={() => setOpen(true)}>{label}</PrimaryButton>}
      <Modal open={open} onClose={() => setOpen(false)} title={t('feedback.modalTitle')} closeLabel={t('feedback.close')}>
        <FeedbackForm onDone={() => setOpen(false)} />
      </Modal>
    </>
  )
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function FeedbackForm({ onDone, variant = 'modal' }: {
  onDone?: () => void
  variant?: 'modal' | 'compact' | 'page'
}) {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const phone = usePhoneField()
  const [email, setEmail] = useState('')
  const [validated, setValidated] = useState(false)
  const [sent, setSent] = useState(false)
  const page = variant === 'page'

  const errors = {
    name: name.trim() ? undefined : t('feedback.required'),
    phone: phone.error,
    email: email.trim() && !emailPattern.test(email.trim()) ? t('feedback.invalidEmail') : undefined,
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setValidated(true)
    const invalid = (['name', 'phone', 'email'] as const).find(field => errors[field])
    if (invalid) {
      (event.currentTarget.elements.namedItem(invalid) as HTMLInputElement).focus()
      return
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className={styles.sent}>
        <p><strong>{t('feedback.sentTitle')}</strong></p>
        <p>{t('feedback.sentDescription')}</p>
        {onDone && <PrimaryButton autoFocus onClick={onDone}>{t('feedback.close')}</PrimaryButton>}
      </div>
    )
  }

  return (
    <form className={`${styles.form} ${page ? styles.pageForm : ''}`} noValidate onSubmit={submit}>
      {variant === 'modal' && <p className={styles.description}>{t('feedback.modalDescription')}</p>}
      <TextField
        label={t('feedback.name')}
        name="name"
        autoComplete="name"
        value={name}
        onChange={event => setName(event.currentTarget.value)}
        error={validated ? errors.name : undefined}
      />
      {page && <TextField label={t('feedback.company')} name="company" autoComplete="organization" />}
      <TextField
        label={t('feedback.phone')}
        {...phone.inputProps}
        error={validated ? errors.phone : undefined}
      />
      {page && (
        <TextField
          label={t('feedback.email')}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="mail@example.com"
          value={email}
          onChange={event => setEmail(event.currentTarget.value)}
          error={validated ? errors.email : undefined}
        />
      )}
      {variant === 'compact' && <PrimaryButton type="submit">{t('consultation.formTitle')}</PrimaryButton>}
      {variant === 'modal' && (
        <>
          <TextArea label={t('feedback.message')} name="message" rows={3} />
          <div className={styles.formActions}>
            <PrimaryButton type="submit">{t('feedback.submit')}</PrimaryButton>
          </div>
        </>
      )}
      {page && (
        <>
          <TextArea label={t('feedback.message')} name="message" rows={4} placeholder={t('feedback.messagePlaceholder')} />
          <PrimaryButton type="submit">{t('feedback.send')}<SendIcon /></PrimaryButton>
          <p className={styles.consent}>{t('feedback.consent')}</p>
        </>
      )}
    </form>
  )
}

import { useState, type ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { editPhone, formatPhone, phoneLength } from './phone-mask'

export function usePhoneField() {
  const { t } = useTranslation()
  const [digits, setDigits] = useState('')

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const native = event.nativeEvent as InputEvent
    const edited = editPhone(digits, input.value, input.selectionStart ?? input.value.length, native.inputType)
    const formatted = formatPhone(edited.digits)
    if (input.value !== formatted) input.value = formatted
    input.setSelectionRange(edited.cursor, edited.cursor)
    setDigits(edited.digits)
  }

  const error = !digits
    ? t('feedback.required')
    : digits.length < phoneLength ? t('feedback.invalidPhone') : undefined

  return {
    error,
    inputProps: {
      name: 'phone',
      type: 'tel',
      inputMode: 'tel',
      autoComplete: 'tel',
      placeholder: '+7 (___) ___ __ __',
      value: formatPhone(digits),
      onChange,
    } as const,
  }
}

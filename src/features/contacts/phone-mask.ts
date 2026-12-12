export const phoneLength = 10

export function formatPhone(digits: string) {
  if (!digits) return ''

  const area = digits.slice(0, 3)
  const rest = [digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)].filter(Boolean)
  const areaCode = `+7 (${area}${area.length === 3 ? ')' : ''}`
  return [areaCode, ...rest].join(' ')
}

function countDigits(value: string) {
  return value.replace(/\D/g, '').length
}

function dialPrefixLength(value: string) {
  const explicit = value.match(/^\s*\+7/)
  if (explicit) return explicit[0].length
  return countDigits(value) === phoneLength + 1 ? (value.match(/^\s*[78]/)?.[0].length ?? 0) : 0
}

function cursorAfterDigits(digits: string, digitIndex: number) {
  const formatted = formatPhone(digits)
  if (digitIndex >= digits.length) return formatted.length
  if (digitIndex === 0) return 4

  const matches = [...formatted.slice(4).matchAll(/\d/g)]
  return 5 + matches[digitIndex - 1].index
}

export function editPhone(previous: string, value: string, cursor: number, inputType = '') {
  const prefix = dialPrefixLength(value)
  const digits = value.slice(prefix).replace(/\D/g, '').slice(0, phoneLength)
  const digitIndex = countDigits(value.slice(prefix, cursor))
  const deletingBackward = inputType === 'deleteContentBackward'
  const deletingForward = inputType === 'deleteContentForward'

  const previousValue = formatPhone(previous)
  if ((deletingBackward || deletingForward) && cursor < 4 && previousValue.length === value.length + 1) {
    return { digits: previous, cursor: 4 }
  }

  if ((deletingBackward || deletingForward) && digits === previous && value !== previousValue) {
    const removed = deletingBackward ? digitIndex - 1 : digitIndex
    if (removed >= 0 && removed < digits.length) {
      const remaining = digits.slice(0, removed) + digits.slice(removed + 1)
      return { digits: remaining, cursor: cursorAfterDigits(remaining, removed) }
    }
  }

  return { digits, cursor: cursorAfterDigits(digits, digitIndex) }
}

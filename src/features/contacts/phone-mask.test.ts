import { expect, test } from 'vitest'
import { editPhone, formatPhone } from './phone-mask'

test('formats a Kazakhstan number from typed or pasted digits', () => {
  expect(formatPhone('')).toBe('')
  expect(formatPhone('700')).toBe('+7 (700)')
  expect(formatPhone('7001234')).toBe('+7 (700) 123 4')
  for (const value of ['7001234567', '+7 700 123 45 67', '87001234567', '77001234567']) {
    const edit = editPhone('', value, value.length)
    expect(edit).toEqual({ digits: '7001234567', cursor: 18 })
  }
})

test('deletes a digit across separators and preserves the logical cursor', () => {
  expect(editPhone('7001234567', '+7 (700)123 45 67', 8, 'deleteContentBackward'))
    .toEqual({ digits: '701234567', cursor: 6 })
  expect(editPhone('7001234567', '+7 (700)123 45 67', 8, 'deleteContentForward'))
    .toEqual({ digits: '700234567', cursor: 7 })
  expect(editPhone('7001234567', '+7 (700) 923 45 67', 10, 'insertText'))
    .toEqual({ digits: '7009234567', cursor: 10 })
  expect(editPhone('7001234567', '', 0, 'deleteContentBackward'))
    .toEqual({ digits: '', cursor: 0 })
})

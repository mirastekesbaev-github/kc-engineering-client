import { expect, test } from 'vitest'
import { coolingEstimate } from './formulas'

test('calculates the cooling estimate and handles boundary values', () => {
  expect(coolingEstimate(4200, 120)).toEqual({ kilowatts: 504, btuPerHour: 1_719_720 })
  expect(coolingEstimate(4200, 0)).toEqual({ kilowatts: 0, btuPerHour: 0 })
})

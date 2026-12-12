import { expect, test } from 'vitest'
import { powerEstimate } from './formulas'

test('calculates the power estimate and handles boundary values', () => {
  expect(powerEstimate(20, 750_000_000, 600_000_000)).toEqual({
    difference: 150_000_000, unitCost: 30_000_000,
  })
  expect(powerEstimate(0, 100, 120)).toEqual({ difference: -20, unitCost: null })
})

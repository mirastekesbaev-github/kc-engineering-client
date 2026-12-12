import { expect, test } from 'vitest'
import { facadeEstimate } from './formulas'

test('calculates the facade estimate and handles boundary values', () => {
  expect(facadeEstimate(12, 1800, 18_000, 24_000)).toEqual({
    ownCost: 388_800_000, alternativeCost: 518_400_000, difference: 129_600_000,
  })
  expect(facadeEstimate(0, 1800, 18_000, 24_000)).toEqual({
    ownCost: 0, alternativeCost: 0, difference: 0,
  })
})

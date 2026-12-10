import { expect, test } from 'vitest'
import { pipelineEstimate } from './formulas'

test('calculates the pipeline estimate and handles boundary values', () => {
  expect(pipelineEstimate(4000, 6_300_000_000, 500_000)).toMatchObject({
    cost: 2_000_000_000, difference: 4_300_000_000, budgetToCost: 3.15,
  })
  expect(pipelineEstimate(4000, 6_300_000_000, 500_000).change).toBeCloseTo(0.68254)
  expect(pipelineEstimate(400, 467_000_000, 500_000)).toMatchObject({
    cost: 200_000_000, difference: 267_000_000,
  })
  expect(pipelineEstimate(400, 467_000_000, 500_000).change).toBeCloseTo(0.57173)
  expect(pipelineEstimate(10, 100, 15)).toEqual({
    cost: 150, difference: -50, change: -0.5, budgetToCost: 100 / 150,
  })
  expect(pipelineEstimate(10, 0, 0)).toEqual({
    cost: 0, difference: 0, change: null, budgetToCost: null,
  })
})

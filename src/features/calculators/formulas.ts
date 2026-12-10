export function pipelineEstimate(length: number, budget: number, rate: number) {
  const cost = length * rate
  const difference = budget - cost
  return {
    cost,
    difference,
    change: budget > 0 ? difference / budget : null,
    budgetToCost: cost > 0 ? budget / cost : null,
  }
}

export function powerEstimate(length: number, contract: number, cost: number) {
  return { difference: contract - cost, unitCost: length > 0 ? cost / length : null }
}

export function facadeEstimate(buildings: number, areaPerBuilding: number, ownRate: number, alternativeRate: number) {
  const area = buildings * areaPerBuilding
  const ownCost = area * ownRate
  const alternativeCost = area * alternativeRate
  return { ownCost, alternativeCost, difference: alternativeCost - ownCost }
}

export function coolingEstimate(area: number, loadPerSquareMetre: number) {
  const kilowatts = area * loadPerSquareMetre / 1000
  return { kilowatts, btuPerHour: Math.round(kilowatts * 3412.142) }
}

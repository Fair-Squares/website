import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateHousingScenario } from '../src/lib/housingCalculator.ts'

const scenario = (changes = {}) => calculateHousingScenario({ pooledFunding: 1_000_000, acquisitionCost: 275_000, comparisonMonthlyRent: 1000, ...changes })

test('rent follows acquisition cost and idle capital earns no rent', () => {
  const r = scenario()
  assert.equal(r.homes, 3)
  assert.equal(r.deployedCapital, 825_000)
  assert.equal(r.unusedCapital, 175_000)
  assert.equal(r.annualRentTarget, 8250)
  assert.equal(r.monthlyRent, 687)
  assert.equal(r.annualGrossRent, 24_732)
  assert.equal(r.monthlySavingPerHome, 313)
})
test('an unaffordable comparison is flagged rather than forcing a 20% discount', () => {
  const r = scenario({ comparisonMonthlyRent: 600 })
  assert.equal(r.monthlyRent, 687)
  assert.equal(r.monthlySavingPerHome, -87)
  assert.equal(r.meetsAffordabilityTarget, false)
})
test('affordability uses the exact threshold, not a rounded display percentage', () => {
  assert.equal(scenario({ acquisitionCost: 320_000, comparisonMonthlyRent: 1000 }).meetsAffordabilityTarget, true)
  assert.equal(scenario({ acquisitionCost: 320_400, comparisonMonthlyRent: 1000 }).meetsAffordabilityTarget, false)
})
test('insufficient capital funds no homes and earns no rent', () => {
  const r = scenario({ pooledFunding: 250_000 })
  assert.equal(r.homes, 0)
  assert.equal(r.annualGrossRent, 0)
  assert.equal(r.unusedCapital, 250_000)
})
test('reject missing, non-finite, negative and fractional monetary inputs', () => {
  for (const value of [undefined, null, 0, -1, NaN, Infinity, 10.5]) {
    assert.throws(() => scenario({ acquisitionCost: value }), /positive whole-euro/)
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateHousingScenario } from '../src/lib/housingCalculator.ts'

const scenario = (changes = {}) => calculateHousingScenario({ pooledFunding: 1_000_000, acquisitionCost: 275_000, monthlyRent: 750, comparisonMonthlyRent: 1000, ...changes })

test('rent comes from purchased homes and idle capital earns no rent', () => {
  const r = scenario()
  assert.equal(r.homes, 3)
  assert.equal(r.deployedCapital, 825_000)
  assert.equal(r.unusedCapital, 175_000)
  assert.equal(r.annualRentPerHome, 9000)
  assert.equal(r.annualGrossRent, 27_000)
  assert.equal(r.monthlySavingPerHome, 250)
})
test('rent above the comparison is reported, not hidden', () => {
  const r = scenario({ comparisonMonthlyRent: 600 })
  assert.equal(r.monthlySavingPerHome, -150)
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
    assert.throws(() => scenario({ monthlyRent: value }), /positive whole-euro/)
  }
})

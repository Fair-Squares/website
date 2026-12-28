import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { EU_HOUSING, EU_OVERBURDEN_RATE, EU_OVERBURDEN_RATE_2023, EU_TOTAL_POPULATION } from '../src/lib/housingData.ts'

const snapshot = JSON.parse(readFileSync(new URL('../data/eurostat-housing-2025-verified-2026-12-28.json', import.meta.url)))
test('all 27 countries match the verified Eurostat values and quality flags', () => {
  assert.equal(EU_HOUSING.length, 27)
  assert.equal(new Set(EU_HOUSING.map(c => c.code)).size, 27)
  for (const row of snapshot.countries) {
    const country = EU_HOUSING.find(c => c.code === row.code)
    assert.equal(country.population, row.population, row.code + ' population')
    assert.equal(country.overburdenRate, row.overburdenRate, row.code + ' rate')
    assert.equal(country.rateStatus ?? null, row.rateStatus, row.code + ' rate flag')
    assert.equal(country.populationStatus ?? null, row.populationStatus, row.code + ' population flag')
    assert.equal(country.seriesBreak ?? false, row.rateStatus === 'b')
  }
})
test('published EU aggregate is retained rather than replaced by the country mean', () => {
  assert.equal(EU_OVERBURDEN_RATE, snapshot.euRate2025)
  assert.equal(EU_OVERBURDEN_RATE_2023, snapshot.euRate2023)
  assert.equal(EU_TOTAL_POPULATION, snapshot.euPopulation2025)
})

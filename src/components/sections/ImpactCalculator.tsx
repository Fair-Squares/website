'use client'

import { useState } from 'react'
import { calculateHousingScenario } from '@/lib/housingCalculator'

const euro = (value: number) => value.toLocaleString('en-IE', {
  style: 'currency', currency: 'EUR', maximumFractionDigits: 0,
})
const fieldClass = 'mt-2 w-full rounded-xl border border-ink-300 bg-white p-3 text-ink'

export function ImpactCalculator() {
  const [funding, setFunding] = useState(1_000_000)
  const [cost, setCost] = useState('275000')
  const [comparisonRent, setComparisonRent] = useState('1000')
  const acquisitionCost = Number(cost)
  const comparisonMonthlyRent = Number(comparisonRent)
  const valid = Number.isSafeInteger(acquisitionCost) && acquisitionCost > 0 && acquisitionCost <= 1_000_000_000 &&
    Number.isSafeInteger(comparisonMonthlyRent) && comparisonMonthlyRent > 0 && comparisonMonthlyRent <= 1_000_000
  const result = valid ? calculateHousingScenario({ pooledFunding: funding, acquisitionCost, comparisonMonthlyRent }) : null

  return (
    <section className="py-10 bg-off border-t border-ink-100" aria-labelledby="calculator-heading">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[.85fr_1.15fr] gap-8">
        <div>
          <h2 id="calculator-heading" className="font-display font-extrabold text-3xl leading-tight text-ink">Explore acquisition funding and rent</h2>
          <p className="text-base leading-relaxed text-ink-600 mt-4">
            These are inputs you choose, not market valuations. Rent follows the prototype’s
            cost-based rule, using the model’s 3% annual target and whole-euro monthly rounding.
          </p>
          <label htmlFor="fs-amount" className="block text-sm font-semibold text-ink-700 mt-6">Pooled funding: {euro(funding)}</label>
          <input id="fs-amount" name="pooled-funding" aria-valuetext={euro(funding)} type="range" min={250_000} max={25_000_000} step={250_000} value={funding} onChange={(e) => setFunding(Number(e.target.value))} className="fs-range w-full mt-4" />
          <div className="flex justify-between text-xs text-ink-600 mt-2"><span>€250,000</span><span>€25 million</span></div>
          <label htmlFor="fs-cost" className="block text-sm font-semibold text-ink-700 mt-6">Acquisition cost per home (€)</label>
          <input id="fs-cost" name="acquisition-cost" type="number" inputMode="numeric" autoComplete="off" min="1" max="1000000000" step="1" value={cost} onChange={(e) => setCost(e.target.value)} aria-invalid={!Number.isSafeInteger(acquisitionCost) || acquisitionCost <= 0 || acquisitionCost > 1_000_000_000} className={fieldClass} />
          <label htmlFor="fs-comparison-rent" className="block text-sm font-semibold text-ink-700 mt-5">Comparison monthly rent per home (€)</label>
          <input id="fs-comparison-rent" name="comparison-rent" type="number" inputMode="numeric" autoComplete="off" min="1" max="1000000" step="1" value={comparisonRent} onChange={(e) => setComparisonRent(e.target.value)} aria-invalid={!Number.isSafeInteger(comparisonMonthlyRent) || comparisonMonthlyRent <= 0 || comparisonMonthlyRent > 1_000_000} className={fieldClass} />
          {!valid ? <p role="alert" className="text-sm text-magenta-700 mt-3">Enter whole-euro amounts: acquisition cost from €1 to €1 billion, comparison rent from €1 to €1 million.</p> : null}
        </div>
        <div className="bg-ink rounded-[26px] p-6 sm:p-8 text-white">
          <p className="text-sm font-semibold text-on-dark">Illustrative scenario · not an investment offer</p>
          {result ? (
            <>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6" aria-live="polite" aria-atomic="true">
                <Fact label="Homes the budget could buy" value={String(result.homes)} note="Purchase cost only; no discount assumed" />
                <Fact label="Unused funding" value={euro(result.unusedCapital)} note="Not included in rental income" />
                <Fact label="Monthly rent per home" value={euro(result.monthlyRent)} note="From acquisition cost × 3% ÷ 12, rounded down" />
                <Fact label="Annual gross rent, all homes" value={euro(result.annualGrossRent)} note="12 months collected in full; before costs" />
              </dl>
              <div className="border-t border-white/20 mt-6 pt-5">
                <p className="text-base font-semibold">
                  {result.monthlySavingPerHome >= 0 ? 'Monthly rent saving per home' : 'Monthly rent above the comparison'}: {euro(Math.abs(result.monthlySavingPerHome))}
                </p>
                <p className="text-sm leading-relaxed text-on-dark mt-2">
                  {result.rentReductionPct >= 0 ? `${result.rentReductionPct.toFixed(1)}% below` : `${Math.abs(result.rentReductionPct).toFixed(1)}% above`} the comparison rent you entered.
                </p>
                <p className={`text-sm leading-relaxed mt-3 ${result.meetsAffordabilityTarget ? 'text-on-dark' : 'text-white font-bold'}`} role={result.meetsAffordabilityTarget ? undefined : 'status'}>
                  {result.meetsAffordabilityTarget
                    ? 'The calculated rent is at least 20% below your comparison input. This does not verify market rent or household affordability.'
                    : 'This scenario does not meet the 20% below-market rent target. The acquisition cost or funding terms would need to change.'}
                </p>
                {result.homes === 0 ? <p className="text-sm font-semibold mt-3">The budget cannot buy one home at this price; no rental income is shown.</p> : null}
              </div>
            </>
          ) : <p className="text-on-dark mt-6">Results appear when both inputs are valid.</p>}
          <p className="text-sm leading-relaxed text-on-dark mt-6">
            Gross rent is not a net investor return. This example does not budget for
            repairs, operating costs, taxes, financing, vacancies or energy upgrades.
            It assumes one household per home and full collection each month. A real
            project needs those costs and legal terms assessed separately; returns are not guaranteed.
          </p>
        </div>
      </div>
    </section>
  )
}

function Fact({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="border border-white/20 rounded-xl p-4">
      <dt className="text-sm text-on-dark">{label}</dt>
      <dd>
        <span className="block font-sans font-bold tabular-nums text-3xl break-words mt-3">{value}</span>
        <p className="text-xs leading-relaxed text-on-dark mt-2">{note}</p>
      </dd>
    </div>
  )
}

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
    <section id="calculator" className="py-16 lg:py-20 bg-mint scroll-mt-20" aria-labelledby="calculator-heading">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[.85fr_1.15fr] gap-8">
        <div>
          <h2 id="calculator-heading" className="font-display font-extrabold text-[clamp(30px,3.6vw,44px)] leading-[1.12] tracking-[-.01em] text-ink">What could the fund buy, and at what rent?</h2>
          <p className="text-lg leading-relaxed text-ink-700 mt-4">
            In this model, rent follows what the home cost to buy, not the local market. Change the
            amounts to see what that means. They are your own examples, not valuations.
          </p>
          <label htmlFor="fs-amount" className="block text-sm font-semibold text-ink-700 mt-6">Money in the fund: {euro(funding)}</label>
          <input id="fs-amount" name="pooled-funding" aria-valuetext={euro(funding)} type="range" min={250_000} max={25_000_000} step={250_000} value={funding} onChange={(e) => setFunding(Number(e.target.value))} className="fs-range w-full mt-4" />
          <div className="flex justify-between text-xs text-ink-600 mt-2"><span>€250,000</span><span>€25 million</span></div>
          <label htmlFor="fs-cost" className="block text-sm font-semibold text-ink-700 mt-6">Purchase cost per home (€)</label>
          <input id="fs-cost" name="acquisition-cost" type="number" inputMode="numeric" autoComplete="off" min="1" max="1000000000" step="1" value={cost} onChange={(e) => setCost(e.target.value)} aria-invalid={!Number.isSafeInteger(acquisitionCost) || acquisitionCost <= 0 || acquisitionCost > 1_000_000_000} className={fieldClass} />
          <label htmlFor="fs-comparison-rent" className="block text-sm font-semibold text-ink-700 mt-5">Monthly rent of a similar home (€)</label>
          <input id="fs-comparison-rent" name="comparison-rent" type="number" inputMode="numeric" autoComplete="off" min="1" max="1000000" step="1" value={comparisonRent} onChange={(e) => setComparisonRent(e.target.value)} aria-invalid={!Number.isSafeInteger(comparisonMonthlyRent) || comparisonMonthlyRent <= 0 || comparisonMonthlyRent > 1_000_000} className={fieldClass} />
          {!valid ? <p role="alert" className="text-sm text-magenta-700 mt-3">Enter whole euros: a purchase cost up to €1 billion and a monthly rent up to €1 million.</p> : null}
        </div>
        <div className="bg-ink rounded-[26px] p-6 sm:p-8 text-white">
          <p className="text-sm font-semibold text-on-dark">An example, not an investment offer</p>
          {result ? (
            <>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6" aria-live="polite" aria-atomic="true">
                <Fact label="Homes the fund could buy" value={String(result.homes)} note="Purchase cost only" />
                <Fact label="Money left over" value={euro(result.unusedCapital)} note="Earns no rent" />
                <Fact label="Monthly rent per home" value={euro(result.monthlyRent)} note="3% of the purchase cost ÷ 12, rounded down" />
                <Fact label="Yearly rent from all homes" value={euro(result.annualGrossRent)} note="Before costs, if all rent is paid" />
              </dl>
              <div className="border-t border-white/20 mt-6 pt-5">
                <p className="text-base font-semibold">
                  {result.monthlySavingPerHome >= 0 ? 'Lower monthly rent per home' : 'Higher monthly rent per home'}: {euro(Math.abs(result.monthlySavingPerHome))}
                </p>
                <p className="text-sm leading-relaxed text-on-dark mt-2">
                  {result.rentReductionPct >= 0 ? `${result.rentReductionPct.toFixed(1)}% below` : `${Math.abs(result.rentReductionPct).toFixed(1)}% above`} the similar home you entered.
                </p>
                {result.homes === 0 ? <p className="text-sm font-semibold mt-3">The fund cannot buy a home at this price yet, so there is no rent to show.</p> : null}
              </div>
            </>
          ) : <p className="text-on-dark mt-6">Correct the amounts to see the result.</p>}
          <p className="text-sm leading-relaxed text-on-dark mt-6">
            The yearly rent is not what members would receive. Repairs, running costs, taxes,
            financing and empty periods still have to be paid. A lower rent than a similar home
            does not prove that a household can afford it.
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

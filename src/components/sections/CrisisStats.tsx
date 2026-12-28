import Link from 'next/link'
import { DATA_YEAR, DATA_CHECKED_ON, DATA_QUALITY_NOTE, EU_AFFECTED_TOTAL, EU_OVERBURDEN_RATE, SOURCES } from '@/lib/housingData'

export function CrisisStats() {
  return (
    <section className="py-20 lg:py-24 bg-ink text-white">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-black text-[clamp(34px,5vw,64px)] leading-[1.08] tracking-[-.02em] max-w-[960px]">
          About {(EU_AFFECTED_TOTAL / 1e6).toFixed(0)} million people in the EU were overburdened by housing costs
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 mt-10">
          <p className="text-lg leading-relaxed text-on-dark">
            That was {EU_OVERBURDEN_RATE}% of people in {DATA_YEAR}. A household is overburdened when housing takes
            more than 40% of its disposable income, after housing allowances.
          </p>
          <div>
            <p className="text-lg leading-relaxed text-on-dark">
              A shortage of homes is only part of the problem. Income, energy costs and access
              to a suitable home also decide who can live securely.
            </p>
            <Link href="/housing-stats" className="inline-block mt-5 font-semibold text-white underline underline-offset-4 focus-visible:outline-white">Compare EU countries</Link>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-on-dark/80 mt-12 max-w-[960px]">
          Sources: <a href={SOURCES.eurostatOverburden.url} target="_blank" rel="noopener noreferrer" className="underline focus-visible:outline-white">{SOURCES.eurostatOverburden.label}</a>{' '}and{' '}
          <a href={SOURCES.eurostatPopulation.url} target="_blank" rel="noopener noreferrer" className="underline focus-visible:outline-white">{SOURCES.eurostatPopulation.label}</a>.
          {' '}The number of people is our own estimate, based on national rates and populations. Checked on {DATA_CHECKED_ON}. {DATA_QUALITY_NOTE}
        </p>
      </div>
    </section>
  )
}

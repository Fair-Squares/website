import Link from 'next/link'
import { DATA_YEAR, DATA_CHECKED_ON, DATA_QUALITY_NOTE, EU_AFFECTED_TOTAL, EU_OVERBURDEN_RATE, SOURCES } from '@/lib/housingData'

export function CrisisStats() {
  return (
    <section className="py-20 lg:py-24 bg-ink text-white">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-black text-[clamp(34px,5vw,64px)] leading-[1.08] tracking-[-.02em] max-w-[960px]">
          About {(EU_AFFECTED_TOTAL / 1e6).toFixed(0)} million people in the EU were overburdened by housing costs.
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 mt-10">
          <p className="text-lg leading-relaxed text-on-dark">
            That was {EU_OVERBURDEN_RATE}% of the population in {DATA_YEAR}. Housing costs count as an
            overburden when they take more than 40% of a household’s disposable income,
            with costs and income net of housing allowances.
          </p>
          <div>
            <p className="text-lg leading-relaxed text-on-dark">
              Housing inequality is more than a shortage of homes. Income, energy costs and access
              to a suitable home all shape who can live securely.
            </p>
            <Link href="/housing-stats" className="inline-block mt-5 font-semibold text-white underline underline-offset-4 focus-visible:outline-white">Explore the housing data</Link>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-on-dark/80 mt-12 max-w-[960px]">
          Sources: <a href={SOURCES.eurostatOverburden.url} target="_blank" rel="noopener noreferrer" className="underline focus-visible:outline-white">{SOURCES.eurostatOverburden.label}</a>{' '}and{' '}
          <a href={SOURCES.eurostatPopulation.url} target="_blank" rel="noopener noreferrer" className="underline focus-visible:outline-white">{SOURCES.eurostatPopulation.label}</a>.
          {' '}The number of people is our estimate from national rates and populations, not a published EU headcount. Verified {DATA_CHECKED_ON}. {DATA_QUALITY_NOTE}
        </p>
      </div>
    </section>
  )
}

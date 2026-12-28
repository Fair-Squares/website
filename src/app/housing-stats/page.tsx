// src/app/housing-stats/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import {
  affectedPeople,
  DATA_YEAR,
  DATA_CHECKED_ON,
  DATA_QUALITY_NOTE,
  EU_HOUSING,
  EU_OVERBURDEN_RATE,
  SOURCES,
} from '@/lib/housingData'

// Route segment config for static optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Housing costs and inequality | Fair Squares',
  description: `Eurostat housing-cost overburden rates for ${DATA_YEAR}, with approximate country headcounts, sources and methodology.`,
  openGraph: {
    title: 'Housing costs and inequality | Fair Squares',
    description: `Eurostat housing-cost overburden rates for ${DATA_YEAR}, with approximate country headcounts, sources and methodology.`,
    url: '/housing-stats',
    siteName: 'Fair Squares',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Housing costs and inequality | Fair Squares',
    description: 'EU housing-cost overburden rates and approximate headcounts, with sources and methodology.',
  },
  alternates: {
    canonical: '/housing-stats',
  },
}

// Largest affected populations first, with the remaining countries combined.
function buildRanking() {
  const ranked = EU_HOUSING
    .map((c) => ({ name: c.name, value: affectedPeople(c) }))
    .sort((a, b) => b.value - a.value)
  const total = ranked.reduce((sum, c) => sum + c.value, 0)
  const top = ranked.slice(0, 8)
  const rest = ranked.slice(8)
  const other = { name: `Other ${rest.length} countries`, value: rest.reduce((sum, c) => sum + c.value, 0) }
  const max = Math.max(top[0].value, other.value)
  const row = (c: { name: string; value: number }) => ({
    ...c,
    share: (c.value / total) * 100,
    width: (c.value / max) * 100,
  })
  return { top: top.map(row), other: row(other), total }
}

const fmt = (n: number) => `≈${(Math.round(n / 1000) * 1000).toLocaleString('en-US')}`

export default function HousingStatsPage() {
  const { top, other, total } = buildRanking()
  const greece = EU_HOUSING.find((c) => c.code === 'EL')!
  const denmark = EU_HOUSING.find((c) => c.code === 'DK')!
  const sweden = EU_HOUSING.find((c) => c.code === 'SE')!

  return (
    <>
      {/* Header */}
      <section className="pt-20 pb-10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 text-center">
          <div className="text-[13px] font-bold uppercase tracking-[.14em] text-teal-700">Housing costs and inequality</div>
          <h1 className="font-display font-black text-[clamp(36px,4.4vw,58px)] leading-[1.06] tracking-[-.02em] text-ink max-w-[820px] mx-auto mt-4">
            A continent struggling with housing costs
          </h1>
          <p className="text-[19px] leading-[1.6] text-ink-600 max-w-[700px] mx-auto mt-5">
            In {DATA_YEAR}, {EU_OVERBURDEN_RATE}% of people in EU private households faced
            housing-cost overburden. The country estimates below show how the affected
            population is distributed, not everyone who cannot find a suitable home.
          </p>
        </div>
      </section>

      {/* Data grid */}
      <section className="pt-6 pb-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] gap-[22px] items-start">
          <div className="flex flex-col gap-5">
            <div className="bg-white border border-ink-200 rounded-[22px] p-[30px] shadow-[0_8px_24px_rgba(35,30,35,0.05)]">
              <h2 className="font-sans text-[19px] font-bold text-ink mb-5">By the numbers</h2>
              <div className="flex flex-col gap-[18px]">
                <div>
                  <div className="text-[13px] font-medium text-ink-600">Estimated affected population</div>
                  <div className="flex items-baseline gap-[9px] mt-1.5 flex-wrap">
                    <span className="font-display font-black text-[30px] leading-none tracking-[-.02em] text-teal-700">
                      {fmt(total)}
                    </span>
                    <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-1 rounded-md">
                      Approximate EU-27 estimate
                    </span>
                  </div>
                </div>
                <div className="h-px bg-ink-100" />
                <div>
                  <div className="text-[13px] font-medium text-ink-600">Largest estimated affected population</div>
                  <div className="font-display font-extrabold text-xl leading-[1.1] text-ink mt-1.5">
                    {top[0].name}, {fmt(top[0].value)}
                  </div>
                </div>
                <div className="h-px bg-ink-100" />
                <div>
                  <div className="text-[13px] font-medium text-ink-600">EU private-household overburden rate</div>
                  <div className="font-display font-extrabold text-xl leading-[1.1] text-ink mt-1.5">
                    {EU_OVERBURDEN_RATE}%
                    <span className="font-sans text-xs font-medium text-ink-600"> &nbsp;Eurostat EU-27 aggregate</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-ink-200 rounded-[22px] p-[30px] shadow-[0_8px_24px_rgba(35,30,35,0.05)]">
              <h2 className="font-sans text-[19px] font-bold text-ink mb-4">Key insights</h2>
              <div className="flex flex-col gap-3">
                <div className="flex gap-[11px] items-start">
                  <span className="w-[7px] h-[7px] rounded-full bg-magenta mt-[7px] flex-none" />
                  <span className="text-[15px] leading-[1.5] text-ink-700">
                    Greece has the highest burden rate in the EU at{' '}
                    <strong className="text-ink font-semibold">{greece.overburdenRate}%</strong>.
                  </span>
                </div>

                <div className="flex gap-[11px] items-start">
                  <span className="w-[7px] h-[7px] rounded-full bg-teal mt-[7px] flex-none" />
                  <span className="text-[15px] leading-[1.5] text-ink-700">
                    Denmark at{' '}
                    <strong className="text-ink font-semibold">{denmark.overburdenRate}%</strong>* and
                    Sweden at <strong className="text-ink font-semibold">{sweden.overburdenRate}%</strong> are above the published EU rate.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-ink-200 rounded-[22px] px-6 py-8 sm:px-10 sm:py-9 shadow-[0_8px_24px_rgba(35,30,35,0.05)]">
            <h2 className="font-sans text-[19px] font-bold text-ink">Where people are overburdened</h2>
            <p className="text-[15px] leading-[1.5] text-ink-600 mt-1.5">
              Estimated people affected, and each country’s share of the EU total
            </p>
            <ul className="flex flex-col gap-[15px] mt-6">
              {[...top, other].map((c) => (
                <li key={c.name}>
                  <div className="flex items-baseline gap-3 text-[15px]">
                    <span className="font-semibold text-ink-700 flex-1">{c.name}</span>
                    <span className="font-semibold text-ink tabular-nums">{fmt(c.value)}</span>
                    <span className="text-[13px] text-ink-600 w-11 text-right tabular-nums">{c.share.toFixed(1)}%</span>
                  </div>
                  <div aria-hidden="true" className="h-2.5 rounded-full bg-ink-100 mt-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${c === other ? 'bg-ink-300' : 'bg-teal'}`}
                      style={{ width: `${c.width}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <div className="text-xs leading-[1.6] text-ink-600 mt-[22px] border-t border-ink-100 pt-3.5">
              Sources:{' '}
              <a href={SOURCES.eurostatOverburden.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-700">
                {SOURCES.eurostatOverburden.label}
              </a>{' '}
              ×{' '}
              <a href={SOURCES.eurostatPopulation.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-700">
                {SOURCES.eurostatPopulation.label}
              </a>
              . Counts are approximate (published rate × total resident population), not official
              survey headcounts: EU-SILC covers people in private households, while the population
              series also includes other residents. Rates are rounded to one decimal place.
              Costs include utilities, not rent alone. The 40% test uses costs and income net of
              housing allowances (<a href={SOURCES.definition.url} target="_blank" rel="noopener noreferrer" className="underline">Eurostat definition</a>).
              Verified {DATA_CHECKED_ON}. {DATA_QUALITY_NOTE} *Denmark has a break in the rate series.
            </div>
          </div>
        </div>
      </section>

      {/* Transformation */}
      <section className="pb-[100px]">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-end mb-[34px]">
            <div>
              <div className="text-[13px] font-bold uppercase tracking-[.14em] text-teal-700">Illustrative housing concept</div>
              <h2 className="font-display font-extrabold text-[clamp(28px,3.2vw,40px)] leading-[1.1] tracking-[-.01em] text-ink max-w-[430px] mt-4">
                How shared housing could fit into a neighbourhood
              </h2>
            </div>
            <p className="text-[17px] leading-[1.65] text-ink-700">
              This illustration explores adding community-owned homes to an existing street.
              It is not a before-and-after record of a Fair Squares project. Affordability
              depends on each project’s legal terms and agreed duration; it is not guaranteed permanent.
            </p>
          </div>
          <div className="bg-mint rounded-[28px] px-6 pt-[34px] pb-[38px] sm:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 mb-[18px]">
              <div className="flex flex-col sm:flex-row gap-3.5 items-start">
                <span className="flex-none text-[12px] font-bold uppercase tracking-[.1em] text-ink-600 bg-white border border-ink-200 rounded-full px-[13px] py-[7px]">
                  Starting concept
                </span>
                <p className="text-[14.5px] font-medium leading-[1.5] text-ink-700 mt-[3px]">
                  An imagined street with different housing tenures.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3.5 items-start">
                <span className="flex-none text-[12px] font-bold uppercase tracking-[.1em] text-white bg-magenta rounded-full px-[13px] py-[7px]">
                  Proposed concept
                </span>
                <p className="text-[14.5px] font-medium leading-[1.5] text-ink-700 mt-[3px]">
                  Imagined community-owned homes in magenta, with a shared garden.
                </p>
              </div>
            </div>
            <Image
              src="/images/transformation.jpg"
              alt="Concept illustration, not a completed project: community-owned homes and shared green space in an existing neighbourhood"
              width={1800}
              height={816}
              className="w-full h-auto block"
              sizes="(max-width: 1120px) 100vw, 1040px"
            />
          </div>
        </div>
      </section>
    </>
  )
}

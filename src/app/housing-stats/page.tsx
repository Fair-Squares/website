// src/app/housing-stats/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from '@/components/icons'
import { JsonLd, ORGANIZATION_ID, SITE_URL } from '@/components/JsonLd'
import {
  affectedPeople,
  COMPARISONS_CHECKED_ON,
  DATA_YEAR,
  DATA_CHECKED_ON,
  DATA_QUALITY_NOTE,
  EU_AFFECTED_TOTAL,
  EU_COST_SHARE,
  EU_HOUSING,
  EU_OVERBURDEN_BY_AREA,
  EU_OVERBURDEN_RATE,
  priceSince2010,
  SOURCES,
} from '@/lib/housingData'

// Route segment config for static optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Housing data | Fair Squares',
  description: `Where housing takes more than 40% of household income: Eurostat rates for all 27 EU countries in ${DATA_YEAR}, with estimated numbers of people and sources.`,
  openGraph: {
    title: 'Housing data | Fair Squares',
    description: `Where housing takes more than 40% of household income: Eurostat rates for all 27 EU countries in ${DATA_YEAR}, with estimated numbers of people and sources.`,
    url: '/housing-stats',
    siteName: 'Fair Squares',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Housing data | Fair Squares',
    description: `Where housing takes more than 40% of household income: Eurostat rates for all 27 EU countries in ${DATA_YEAR}.`,
  },
  alternates: {
    canonical: '/housing-stats',
  },
}

const highestRate = Math.max(...EU_HOUSING.map((country) => country.overburdenRate))

const rows = [
  ...EU_HOUSING.map((country) => ({
    name: country.name,
    rate: country.overburdenRate,
    people: affectedPeople(country),
    seriesBreak: country.seriesBreak ?? false,
    isEu: false,
  })),
  { name: 'EU overall', rate: EU_OVERBURDEN_RATE, people: EU_AFFECTED_TOTAL, seriesBreak: false, isEu: true },
].sort((a, b) => b.rate - a.rate)

const byPeople = [...EU_HOUSING].sort((a, b) => affectedPeople(b) - affectedPeople(a))
const mostPeople = byPeople[0]
const highest = EU_HOUSING.find((country) => country.overburdenRate === highestRate)!
const aboveAverage = EU_HOUSING.filter((country) => country.overburdenRate > EU_OVERBURDEN_RATE).length

const millions = (people: number, digits = 1) => `${(people / 1e6).toFixed(digits)} million`
const people = (count: number) =>
  count >= 1e6 ? millions(count) : (Math.round(count / 1000) * 1000).toLocaleString('en-GB')

const findings = [
  {
    title: 'Highest rate',
    text: `In ${highest.name}, housing costs overburden ${highest.overburdenRate}% of people. That is the highest rate in the EU.`,
  },
  {
    title: 'Most people',
    text: `${mostPeople.name} has the most people affected: about ${millions(affectedPeople(mostPeople))}, or ${Math.round((affectedPeople(mostPeople) / EU_AFFECTED_TOTAL) * 100)}% of the EU total.`,
  },
  {
    title: 'Above the average',
    text: `${aboveAverage} of the 27 countries have a rate above the EU average of ${EU_OVERBURDEN_RATE}%.`,
  },
]

const euros = (amount: number) => `€${(Math.round(amount / 1000) * 1000).toLocaleString('en-GB')}`
const examplePrice = 100_000

const comparisons = [
  {
    title: 'People on low incomes',
    text: `Housing takes ${Math.round(EU_COST_SHARE.everyone)}% of household income on average. For people on low incomes it takes ${Math.round(EU_COST_SHARE.lowIncome)}%.`,
    measure: 'Share of income spent on housing',
    bars: [
      { label: 'Low incomes', value: EU_COST_SHARE.lowIncome, shown: `${Math.round(EU_COST_SHARE.lowIncome)}%` },
      { label: 'Average', value: EU_COST_SHARE.everyone, shown: `${Math.round(EU_COST_SHARE.everyone)}%` },
      { label: 'Everyone else', value: EU_COST_SHARE.everyoneElse, shown: `${Math.round(EU_COST_SHARE.everyoneElse)}%` },
    ],
  },
  {
    title: 'People in cities',
    text: 'In cities, housing costs overburden a larger share of people than in towns or in the countryside.',
    measure: 'Share of people overburdened',
    bars: [
      { label: 'Cities', value: EU_OVERBURDEN_BY_AREA.cities, shown: `${EU_OVERBURDEN_BY_AREA.cities.toFixed(1)}%` },
      { label: 'Towns and suburbs', value: EU_OVERBURDEN_BY_AREA.townsAndSuburbs, shown: `${EU_OVERBURDEN_BY_AREA.townsAndSuburbs.toFixed(1)}%` },
      { label: 'Countryside', value: EU_OVERBURDEN_BY_AREA.ruralAreas, shown: `${EU_OVERBURDEN_BY_AREA.ruralAreas.toFixed(1)}%` },
    ],
  },
  {
    title: 'People who want to buy',
    text: `House prices rose ${Math.round(priceSince2010(100, 2025) - 100)}% between 2010 and 2025, almost all of it after 2015.`,
    measure: `A home that cost ${euros(examplePrice)} in 2010`,
    bars: ([2025, 2015, 2010] as const).map((year) => ({
      label: String(year),
      value: priceSince2010(examplePrice, year),
      shown: euros(priceSince2010(examplePrice, year)),
    })),
  },
]

const gaps = [
  { title: 'People without a home', text: 'The survey covers people in private households. It leaves out people who are homeless or live in institutions.' },
  { title: 'People who cannot move', text: 'Someone who stays with family or in an unsuitable home because nothing else is affordable may not appear as overburdened.' },
  { title: 'Differences within a country', text: 'A national rate hides differences between cities, neighbourhoods and income groups. A local pilot needs local figures.' },
]

const datasetData = {
  '@type': 'Dataset',
  name: `Housing cost overburden in the EU, ${DATA_YEAR}`,
  description: `The share of people in each of the 27 EU countries whose household spends more than 40% of its disposable income on housing in ${DATA_YEAR}, with an estimate of the number of people. Based on Eurostat data.`,
  url: `${SITE_URL}/housing-stats`,
  temporalCoverage: String(DATA_YEAR),
  spatialCoverage: 'European Union',
  variableMeasured: ['Housing cost overburden rate (%)', 'Estimated number of people overburdened'],
  isBasedOn: [SOURCES.eurostatOverburden.url, SOURCES.eurostatPopulation.url],
  isAccessibleForFree: true,
  creator: { '@id': ORGANIZATION_ID },
}

const linkClass = 'underline underline-offset-2 hover:text-teal-700'
const h2Class = 'font-display font-extrabold text-[clamp(28px,3.2vw,42px)] leading-[1.12] tracking-[-.01em] text-ink'

export default function HousingStatsPage() {
  return (
    <>
      <JsonLd data={datasetData} />
      {/* Header, with the definition the rest of the page depends on */}
      <section className="pt-16 lg:pt-20 pb-16">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="font-display font-black text-[clamp(36px,4.6vw,60px)] leading-[1.05] tracking-[-.02em] text-ink">
              Housing costs overburden {millions(EU_AFFECTED_TOTAL, 0).replace(' ', '\u00a0')} people in the EU
            </h1>
            <p className="text-[19px] leading-[1.6] text-ink-600 max-w-[540px] mt-6">
              That was about {EU_OVERBURDEN_RATE}% of people in {DATA_YEAR}. The rate differs widely
              from one country to the next.
            </p>
          </div>
          <div className="bg-mint rounded-[28px] p-7 sm:p-9">
            <h2 className="font-sans text-lg font-bold text-ink">What “overburdened” means</h2>
            <p className="text-base leading-[1.6] text-ink-700 mt-2">
              More than 40% of a household’s disposable income goes to housing, including energy.
              Housing allowances are taken into account.
            </p>
            <div aria-hidden="true" className="mt-6">
              <div className="flex h-14 overflow-hidden rounded-xl text-sm font-bold">
                <div className="flex w-2/5 items-center bg-magenta px-3 text-white sm:px-4">Housing</div>
                <div className="flex flex-1 items-center bg-white px-3 text-ink-700 sm:px-4">Everything else</div>
              </div>
              <div className="ml-[40%] mt-1 h-3 border-l-2 border-ink" />
              <p className="ml-[40%] -translate-x-1/2 w-max text-sm font-bold text-ink">40% of income</p>
            </div>
          </div>
        </div>
      </section>

      {/* All 27 countries */}
      <section className="py-16 lg:py-20 bg-white border-y border-ink-200">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-12 lg:gap-16 items-start">
          <div>
            <h2 className={h2Class}>Every EU country compared</h2>
            <p className="text-[17px] leading-[1.6] text-ink-600 mt-3">
              Share of people overburdened by housing costs in {DATA_YEAR}, and our estimate of how
              many people that is.
            </p>
            <table className="w-full mt-8 text-[15px]">
              <thead className="text-left text-[13px] text-ink-600">
                <tr>
                  <th scope="col" className="pb-2 font-medium">Country</th>
                  <th aria-hidden="true" className="hidden sm:table-cell" />
                  <th scope="col" className="pb-2 pl-3 text-right font-medium">Rate</th>
                  <th scope="col" className="pb-2 pl-3 text-right font-medium">People</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ name, rate, people: count, seriesBreak, isEu }) => (
                  <tr key={name} className={isEu ? 'font-bold text-ink' : 'text-ink-700'}>
                    <th scope="row" className="h-9 w-[1%] whitespace-nowrap pr-4 text-left font-[inherit]">
                      {name}{seriesBreak ? '*' : ''}
                    </th>
                    <td aria-hidden="true" className="hidden h-9 sm:table-cell">
                      <div className={`h-3.5 rounded-r-full ${isEu ? 'bg-ink' : rate > EU_OVERBURDEN_RATE ? 'bg-magenta' : 'bg-teal'}`} style={{ width: `${(rate / highestRate) * 100}%` }} />
                    </td>
                    <td className="h-9 w-[1%] whitespace-nowrap pl-4 text-right font-semibold tabular-nums">{rate.toFixed(1)}%</td>
                    <td className="h-9 w-[1%] whitespace-nowrap pl-4 text-right tabular-nums">{people(count)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm leading-[1.6] text-ink-600 mt-4">
              <span className="hidden sm:inline">Magenta bars are above the EU average. </span>
              *Not directly comparable with earlier years, because the way the data is collected changed.
            </p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3 lg:sticky lg:top-28 lg:grid-cols-1">
            {findings.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-teal pt-4">
                <dt className="text-lg font-bold text-ink">{title}</dt>
                <dd className="text-base leading-[1.6] text-ink-700 mt-1.5">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* EU averages that show who carries the most */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <h2 className={h2Class}>Who is hit hardest</h2>
          <p className="text-[17px] leading-[1.6] text-ink-600 mt-3">
            Averages for the whole EU. The first two are for {DATA_YEAR}.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12 mt-9">
            {comparisons.map(({ title, text, measure, bars }) => (
              <li key={title} className="flex flex-col">
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="text-base leading-[1.65] text-ink-700 mt-2 mb-6">{text}</p>
                <p className="text-sm leading-[1.5] text-ink-600 mt-auto">{measure}</p>
                <ul className="mt-3 grid gap-3">
                  {bars.map(({ label, value, shown }, index) => (
                    <li key={label} className="text-[15px] text-ink-700">
                      <p className="flex justify-between gap-4">
                        <span>{label}</span> <span className="font-semibold tabular-nums">{shown}</span>
                      </p>
                      <div aria-hidden="true" className={`mt-1 h-3.5 rounded-r-full ${index === 0 ? 'bg-magenta' : 'bg-teal'}`} style={{ width: `${(value / bars[0].value) * 100}%` }} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Limits of the data */}
      <section className="py-16 lg:py-20 bg-white border-y border-ink-200">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <h2 className={h2Class}>What these numbers leave out</h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-9">
            {gaps.map(({ title, text }) => (
              <li key={title}>
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="text-base leading-[1.65] text-ink-700 mt-2">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 border-t border-ink-200 pt-6 max-w-[860px]">
            <h3 className="text-base font-bold text-ink">Sources and method</h3>
            <p className="text-sm leading-[1.7] text-ink-600 mt-2">
              Rates: <a href={SOURCES.eurostatOverburden.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{SOURCES.eurostatOverburden.label}</a>.
              {' '}Population: <a href={SOURCES.eurostatPopulation.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{SOURCES.eurostatPopulation.label}</a>.
              {' '}Definition: <a href={SOURCES.definition.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{SOURCES.definition.label}</a>.
              {' '}We estimate the number of people by multiplying each country’s rate by its total population.
              These are not official headcounts, because the population figures also include people who do not
              live in private households. The EU total is the sum of the country estimates.
              {' '}Checked on {DATA_CHECKED_ON}. {DATA_QUALITY_NOTE}
            </p>
            <p className="text-sm leading-[1.7] text-ink-600 mt-3">
              Who is hit hardest: <a href={SOURCES.eurostatCostShare.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{SOURCES.eurostatCostShare.label}</a>;
              {' '}<a href={SOURCES.eurostatByArea.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{SOURCES.eurostatByArea.label}</a>;
              {' '}<a href={SOURCES.eurostatHousePrices.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{SOURCES.eurostatHousePrices.label}</a>.
              {' '}A low income is below 60% of the national median. House prices are not adjusted for inflation.
              Checked on {COMPARISONS_CHECKED_ON}.
            </p>
          </div>
        </div>
      </section>

      {/* Next step */}
      <section className="py-14 bg-mint">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display font-extrabold text-[clamp(24px,2.6vw,34px)] leading-[1.15] tracking-[-.01em] text-ink">What we want to do about it</h2>
            <p className="text-[17px] leading-[1.6] text-ink-700 max-w-[620px] mt-2">
              See how a community-owned fund could help pay for homes with a capped return.
            </p>
          </div>
          <Link href="/how-it-works" className="inline-flex flex-none items-center gap-2 self-start rounded-full bg-teal-700 px-7 py-[15px] text-base font-bold text-white transition-colors hover:bg-teal-800 md:self-auto">
            How it works <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}

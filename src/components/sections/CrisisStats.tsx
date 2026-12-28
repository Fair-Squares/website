import Link from 'next/link'
import { DATA_YEAR, DATA_CHECKED_ON, DATA_QUALITY_NOTE, EU_AFFECTED_TOTAL, EU_OVERBURDEN_RATE, SOURCES } from '@/lib/housingData'

const facts = [
  { value: `${EU_OVERBURDEN_RATE}%`, text: `Of the EU population faced housing cost overburden in ${DATA_YEAR}.` },
  { value: `≈${(EU_AFFECTED_TOTAL / 1e6).toFixed(0)}M`, text: 'People affected, estimated from national rates and populations.' },
  { value: '40%', text: 'Of disposable income: the threshold above which housing costs count as overburden, with costs and income net of housing allowances.' },
]

export function CrisisStats() {
  return (
    <section className="py-16 border-t border-ink-100">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-extrabold text-[clamp(28px,3.5vw,42px)] leading-[1.15] text-ink">Housing inequality is more than a shortage of homes.</h2>
        <p className="text-lg leading-relaxed text-ink-600 max-w-[720px] mt-4">
          Income, housing costs and access to suitable homes shape who can live securely.
          Local solutions need to consider residents’ needs, energy costs and the funding available.
        </p>
        <dl className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          {facts.map(({ value, text }) => (
            <div key={value} className="bg-white border border-ink-200 rounded-[22px] p-7">
              <dt className="font-display font-black text-4xl text-teal-700">{value}</dt>
              <dd className="text-base leading-relaxed text-ink-700 mt-3">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="text-xs leading-relaxed text-ink-600 mt-4">
          Sources: <a href={SOURCES.eurostatOverburden.url} target="_blank" rel="noopener noreferrer" className="underline">{SOURCES.eurostatOverburden.label}</a>{' '}and{' '}
          <a href={SOURCES.eurostatPopulation.url} target="_blank" rel="noopener noreferrer" className="underline">{SOURCES.eurostatPopulation.label}</a>.
          {' '}National estimates are not a separately published EU headcount. Verified {DATA_CHECKED_ON}. {DATA_QUALITY_NOTE}
        </p>
        <Link href="/housing-stats" className="inline-block mt-5 font-semibold text-teal-700 underline underline-offset-4">Explore the housing data</Link>
      </div>
    </section>
  )
}

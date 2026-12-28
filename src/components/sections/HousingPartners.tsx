import Link from 'next/link'

const roles = [
  { title: 'Residents and communities', text: 'Define housing needs, workable household budgets and how residents should take part in decisions.' },
  { title: 'Housing providers and property owners', text: 'Assess suitable homes, purchase costs, upkeep and the funding needed to manage them over time.' },
  { title: 'Municipalities and local partners', text: 'Check land arrangements, tenant protections and eligibility for any local housing support.' },
]

export function HousingPartners() {
  return (
    <section className="py-16 bg-mint">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-extrabold text-[clamp(28px,3vw,40px)] leading-[1.15] text-ink">Develop the model with the people it affects.</h2>
        <p className="text-lg leading-relaxed text-ink-700 max-w-[720px] mt-4">
          A pilot needs more than money to buy homes. It needs workable rents,
          secure tenancy terms and a plan for repairs and energy bills.
          We want local partners to help test those arrangements.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {roles.map(({ title, text }) => (
            <div key={title} className="border-t border-teal-300 pt-5">
              <h3 className="font-sans text-lg font-bold text-ink">{title}</h3>
              <p className="text-base leading-relaxed text-ink-700 mt-3">{text}</p>
            </div>
          ))}
        </div>
        <Link href="/about#approach" className="inline-block mt-7 font-semibold text-teal-700 underline underline-offset-4">Our priorities for a housing pilot</Link>
      </div>
    </section>
  )
}

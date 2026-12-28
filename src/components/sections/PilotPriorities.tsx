const priorities = [
  { title: 'Rent that fits household budgets', text: 'Compare rent, service charges and energy bills with residents’ incomes. A discount on market rent is not enough on its own.' },
  { title: 'Homes people can rely on', text: 'Agree who can access a home, how long affordability terms apply and how residents can influence management.' },
  { title: 'Funding for the life of a home', text: 'Plan for acquisition, maintenance and future upgrades. Set out who pays, who manages the homes and how risks are shared.' },
]

export function PilotPriorities() {
  return (
    <section id="approach" className="py-16 bg-mint scroll-mt-24">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-extrabold text-[clamp(28px,3vw,40px)] leading-[1.15] text-ink">What a local pilot must establish</h2>
        <p className="text-lg leading-relaxed text-ink-700 max-w-[760px] mt-4">
          We want to develop the fund with residents, housing providers and municipalities.
          Together, we need to agree what affordable housing means locally and how to keep it affordable over time.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-8">
          {priorities.map(({ title, text }) => (
            <li key={title} className="border-t border-teal-300 pt-5">
              <h3 className="text-lg font-bold text-ink">{title}</h3>
              <p className="text-base leading-relaxed text-ink-700 mt-2">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

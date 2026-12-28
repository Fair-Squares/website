const priorities = [
  { title: 'Rent that fits household budgets', text: 'Rent, service charges and energy bills have to fit residents’ incomes. Being cheaper than the market is not enough.' },
  { title: 'A home people can rely on', text: 'Residents need a secure tenancy, clear rules on who can apply and a say in how their home is managed.' },
  { title: 'Money for upkeep', text: 'Repairs and energy upgrades need a budget from the start, with clear agreements on who pays and who does the work.' },
]

export function PilotPriorities() {
  return (
    <section id="approach" className="py-16 bg-mint scroll-mt-24">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-extrabold text-[clamp(28px,3vw,40px)] leading-[1.15] text-ink">What an affordable home needs</h2>
        <p className="text-lg leading-relaxed text-ink-700 max-w-[760px] mt-4">
          Money to buy a home is only the start. These are the three things we want every
          Fair Squares home to get right.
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

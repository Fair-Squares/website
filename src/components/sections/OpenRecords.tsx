import Link from 'next/link'

const records = [
  {
    title: 'Anyone can check',
    items: ['How much money the fund holds', 'Which homes were proposed and approved', 'Vote totals and funding decisions'],
    className: 'bg-white border border-ink-200 text-ink',
  },
  {
    title: 'Stays private to members',
    items: ['Who put in how much', 'How each member voted', 'The documents used to verify them'],
    className: 'bg-ink border border-ink text-white',
  },
]

export function OpenRecords() {
  return (
    <section className="pb-[100px]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-14 items-center">
        <div>
          <h2 className="font-display font-extrabold text-[clamp(30px,3.5vw,44px)] leading-[1.1] tracking-[-.01em] text-ink">
            Open books. Private lives.
          </h2>
          <p className="text-lg leading-relaxed text-ink-600 mt-4">
            Decentralised technology can keep the fund’s records on a shared network
            instead of on our computers alone. Everyone can check the fund, while
            cryptography keeps personal details out of view.
          </p>
          <Link href="/how-it-works#technology" className="inline-block mt-5 font-semibold text-teal-700 underline underline-offset-4">
            What the technology can and cannot do
          </Link>
        </div>
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {records.map(({ title, items, className }) => (
              <div key={title} className={`rounded-[22px] p-7 ${className}`}>
                <h3 className="font-sans text-lg font-bold">{title}</h3>
                <ul className="mt-4 text-base leading-normal">
                  {items.map((item) => <li key={item} className="border-t border-current/15 py-3 last:pb-0">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-ink-600 mt-4">
            This is the design we are working towards. The prototype tests parts of it with demo
            funds, and some links between one member’s actions are still visible.
          </p>
        </div>
      </div>
    </section>
  )
}

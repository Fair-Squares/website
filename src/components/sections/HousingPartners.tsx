import Link from 'next/link'
import { ArrowUpRight } from '@/components/icons'

const roles = [
  { title: 'Residents and communities', text: 'Tell us which homes are needed, what rent works for your household and how you want to take part in decisions.' },
  { title: 'Housing providers and owners', text: 'Help us assess suitable homes, their purchase price and what it costs to look after them.' },
  { title: 'Municipalities and local partners', text: 'Help us work out land arrangements, tenant protections and any local housing support.' },
]

export function HousingPartners() {
  return (
    <section className="py-20 lg:py-24 bg-mint">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-black text-[clamp(32px,4.2vw,54px)] leading-[1.08] tracking-[-.015em] text-ink">Help shape a local housing pilot</h2>
        <p className="text-lg leading-relaxed text-ink-700 max-w-[680px] mt-5">
          We have a working prototype that uses no real money. The next step is a pilot in
          one neighbourhood, with partners who know what is needed there.
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-11">
          {roles.map(({ title, text }) => (
            <li key={title} className="border-t-2 border-teal pt-5">
              <h3 className="text-lg font-bold text-ink">{title}</h3>
              <p className="text-base leading-relaxed text-ink-700 mt-2">{text}</p>
            </li>
          ))}
        </ul>
        <div className="flex gap-3 mt-11 flex-wrap">
          <Link href="/find-us" className="inline-flex items-center px-7 py-4 rounded-full text-base font-bold text-white bg-magenta hover:bg-magenta-600">
            Discuss a pilot
          </Link>
          <a href="https://proto.fair-squares.nl/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-base font-bold text-ink border-[1.5px] border-ink hover:bg-ink hover:text-white">
            Try the demo <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

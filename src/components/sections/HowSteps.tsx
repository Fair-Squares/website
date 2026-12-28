import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/components/icons'

const principles = [
  {
    image: { src: '/images/illustrations/invest-piggybank.png', width: 1279, height: 1490 },
    title: 'Pool money',
    text: 'Verified members put money into one housing fund. They hold shares in the fund, not in a particular home.',
  },
  {
    image: { src: '/images/illustrations/housing-fund.png', width: 707, height: 1095 },
    title: 'Cap the return',
    text: 'The plan is to cap members’ rental return at around 3% a year. That way, rent can follow the cost of the home instead of the market.',
  },
  {
    image: { src: '/images/illustrations/governance-table.png', width: 1898, height: 1428 },
    title: 'Decide together',
    text: 'A housing council reviews each proposal, and then members vote. We want residents and housing providers to have a say too.',
  },
]

export function HowSteps() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-extrabold text-[clamp(30px,3.8vw,48px)] leading-[1.1] tracking-[-.015em] text-ink max-w-[680px]">
          How shared funding could support affordable homes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14 mt-14">
          {principles.map(({ image, title, text }) => (
            <div key={title}>
              <div className="flex h-[210px] items-end">
                <Image {...image} alt="" sizes="320px" className="max-h-full w-auto max-w-full object-contain" />
              </div>
              <h3 className="font-display font-extrabold text-2xl text-ink mt-7">{title}</h3>
              <p className="text-base leading-relaxed text-ink-700 mt-3">{text}</p>
            </div>
          ))}
        </div>
        <Link href="/how-it-works" className="inline-flex items-center gap-2 mt-12 px-7 py-3.5 rounded-full text-base font-bold text-ink border-[1.5px] border-ink hover:bg-ink hover:text-white">
          See all six steps <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}

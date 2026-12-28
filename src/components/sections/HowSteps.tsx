import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/components/icons'

const principles = [
  {
    image: { src: '/images/illustrations/invest-piggybank.png', width: 1279, height: 1490 },
    title: 'Pool capital',
    text: 'Verified members pool money in a housing fund. Their shares represent a stake in the fund, not ownership of a particular home.',
  },
  {
    image: { src: '/images/illustrations/housing-fund.png', width: 707, height: 1095 },
    title: 'Cap the return',
    text: 'Aim for an annual rental return capped at around 3%, so rent can follow the cost of the home rather than the market. The target needs to fit the project’s full costs.',
  },
  {
    image: { src: '/images/illustrations/governance-table.png', width: 1898, height: 1428 },
    title: 'Govern together',
    text: 'A housing council reviews proposals before members vote. A pilot must also define how residents and housing providers take part.',
  },
]

export function HowSteps() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <h2 className="font-display font-extrabold text-[clamp(30px,3.8vw,48px)] leading-[1.1] tracking-[-.015em] text-ink max-w-[680px]">
          How shared funding could support affordable homes.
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
          See the funding process <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  )
}

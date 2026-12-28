import Link from 'next/link'
import { ArrowRight, Coins, Scale, Vote } from '@/components/icons'

const steps = [
  {
    Icon: Coins,
    title: 'Pool capital',
    text: 'Verified members pool money in a housing fund. Their shares represent a stake in the fund, not ownership of a particular home.',
  },
  {
    Icon: Scale,
    title: 'Cap the return',
    text: 'Aim for an annual rental return capped at around 3%, so rent can follow the cost of the home rather than the market. The target needs to fit the project’s full costs.',
  },
  {
    Icon: Vote,
    title: 'Govern together',
    text: 'A housing council reviews proposals before members vote. A pilot must also define how residents and housing providers take part.',
  },
]

export function HowSteps() {
  return (
    <section className="py-[100px]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <h2 className="font-display font-extrabold text-[clamp(30px,3.5vw,44px)] leading-[1.1] tracking-[-.01em] text-ink">
            How shared funding could support affordable homes.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px]">
          {steps.map(({ Icon, title, text }) => (
            <div
              key={title}
              className="bg-white border border-ink-200 rounded-[22px] px-7 py-[30px] shadow-[0_8px_24px_rgba(35,30,35,0.05)]"
            >
              <div className="w-[52px] h-[52px] rounded-[14px] bg-mint flex items-center justify-center">
                <Icon className="w-6 h-6 text-teal-700" strokeWidth={2} />
              </div>
              <h3 className="font-sans text-[21px] font-bold leading-[1.2] text-ink mt-[22px]">{title}</h3>
              <p className="text-[15px] leading-[1.6] text-ink-600 mt-[11px]">{text}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-[9px] px-7 py-3.5 rounded-full text-base font-bold text-ink border-[1.5px] border-ink transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-ink hover:text-white hover:-translate-y-px"
          >
            See the funding process
            <ArrowRight className="w-[17px] h-[17px]" />
          </Link>
        </div>
      </div>
    </section>
  )
}

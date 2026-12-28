import Link from 'next/link'
import { ArrowUpRight } from '@/components/icons'

export function ClosingCta() {
  return (
    <section className="pb-[110px]">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="bg-ink rounded-[32px] px-8 py-12 sm:px-16 sm:py-[72px] relative overflow-hidden">
          <div className="absolute inset-0 fs-dots opacity-50" />
          <div className="relative max-w-[620px]">
            <h2 className="font-display font-black text-[clamp(32px,3.8vw,52px)] leading-[1.05] tracking-[-.015em] text-white">
              Help shape a local housing pilot.
            </h2>
            <p className="text-lg leading-[1.6] text-on-dark mt-5">
              Work with us on the housing needs, funding terms and resident participation
              a pilot should test. You can also explore the prototype, which uses no real funds.
            </p>
            <div className="flex gap-3.5 mt-[34px] flex-wrap">
              <Link
                href="/find-us"
                className="inline-flex items-center gap-[9px] px-[30px] py-4 rounded-full text-[17px] font-bold text-white bg-magenta shadow-[0_10px_26px_rgba(191,19,99,0.24)] transition-[background-color,border-color,transform] duration-150 hover:bg-magenta-600 hover:-translate-y-px"
              >
                Discuss a pilot
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="https://proto.fair-squares.nl/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-[9px] px-[30px] py-4 rounded-full text-[17px] font-bold text-white border-[1.5px] border-white/55 transition-[background-color,border-color,transform] duration-150 hover:bg-white/10"
              >
                Explore the demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

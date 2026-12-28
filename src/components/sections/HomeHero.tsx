import Link from 'next/link'
import { ArrowRight } from '@/components/icons'
import { StreetCompare } from '@/components/sections/StreetCompare'

export function HomeHero() {
  return (
    <section id="top" className="pt-12 pb-20 lg:pt-10">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-display font-black text-[clamp(40px,5.4vw,68px)] leading-[1.05] tracking-[-.02em] text-ink">
            Affordable homes.<br /><span className="text-teal-700">A fairer share.</span>
          </h1>
          <p className="text-xl leading-[1.6] text-ink-700 max-w-[480px] mt-7">
            Housing costs leave too many people with too little to live on.
            We are developing a community-owned fund to help finance affordable homes,
            share decisions and keep returns capped.
          </p>
          <div className="flex gap-3 mt-8 flex-wrap">
            <Link href="/how-it-works" className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-base font-bold text-white bg-teal-700 hover:bg-teal-800">
              How the model works <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/find-us" className="inline-flex items-center px-7 py-4 rounded-full text-base font-bold text-ink border-[1.5px] border-ink hover:bg-ink hover:text-white">
              Discuss a housing pilot
            </Link>
          </div>
          <p className="text-sm leading-relaxed text-ink-600 max-w-[480px] mt-7">
            The model aims for a capped annual rental return of around 3%. This is a design goal,
            not a guaranteed return. Rents need to be set locally, around what residents can afford.
          </p>
        </div>
        <div className="xl:-mr-16"><StreetCompare /></div>
      </div>
    </section>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/components/icons'

export function HomeHero() {
  return (
    <section id="top" className="pt-16 pb-16">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] gap-12 items-center">
        <div>
          <p className="text-sm font-semibold text-teal-700 mb-4">Community-funded affordable housing</p>
          <h1 className="font-display font-black text-[clamp(40px,5.4vw,68px)] leading-[1.05] tracking-[-.02em] text-ink">
            Affordable homes.<br /><span className="text-teal-700">A fairer share.</span>
          </h1>
          <p className="text-lg leading-[1.6] text-ink-600 max-w-[480px] mt-6">
            Housing costs leave too many people with too little to live on.
            We are developing a community-owned fund to help finance affordable homes,
            share decisions and keep returns capped.
          </p>
          <div className="flex gap-3 mt-7 flex-wrap">
            <Link href="/how-it-works" className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-base font-bold text-white bg-teal-700 hover:bg-teal-800">
              How the model works <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/find-us" className="inline-flex items-center px-7 py-4 rounded-full text-base font-bold text-ink border-[1.5px] border-ink hover:bg-ink hover:text-white">
              Discuss a housing pilot
            </Link>
          </div>
          <p className="text-sm leading-relaxed text-ink-600 mt-6">
            The model aims for a capped annual rental return of around 3%. This is a design goal,
            not a guaranteed return. Rents need to be set locally, around what residents can afford.
          </p>
        </div>
        <div className="relative aspect-square rounded-[28px] bg-mint overflow-hidden flex items-center justify-center">
          <Image src="/images/illustrations/housing-fund.png" alt="Illustration of a community housing fund" width={707} height={1095} priority sizes="(max-width: 1024px) 70vw, 480px" className="w-[56%] h-auto" />
        </div>
      </div>
    </section>
  )
}

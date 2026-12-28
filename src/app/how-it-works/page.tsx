// src/app/how-it-works/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ImpactCalculator } from '@/components/sections/ImpactCalculator'
import {
  ArrowUpRight,
  Layers,
  Lock,
  ShieldCheck,
} from '@/components/icons'

// Route segment config for static optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'How it works | Fair Squares',
  description: 'From members’ money to a managed home: how the proposed fund would review, vote on and pay for affordable homes, and what happens to the rent.',
  openGraph: {
    title: 'How it works | Fair Squares',
    description: 'From members’ money to a managed home: how the proposed fund would review, vote on and pay for affordable homes, and what happens to the rent.',
    url: '/how-it-works',
    siteName: 'Fair Squares',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How it works | Fair Squares',
    description: 'From members’ money to a managed home: how the proposed fund would review, vote on and pay for affordable homes, and what happens to the rent.',
  },
  alternates: {
    canonical: '/how-it-works',
  },
}

const steps = [
  {
    title: 'Members pool money',
    text: 'Verified members put money into the housing fund. They can ask for it back, but a withdrawal depends on the money available and the fund’s rules, so it may take time.',
    image: { src: '/images/illustrations/invest-piggybank.png', alt: 'Hands putting money into a piggy bank', width: 1279, height: 1490 },
  },
  {
    title: 'An owner proposes a home',
    text: 'The owner submits a valuation and a building assessment. Reviewers look at the price, land and ownership terms, local housing needs, repairs and energy performance.',
    image: { src: '/images/illustrations/propose-housing.png', alt: 'A drawing of a row of homes with an energy rating', width: 1640, height: 1208 },
  },
  {
    title: 'The council reviews, members vote',
    text: 'A housing council checks each proposal first. Members then vote on the proposals that pass. A pilot also has to agree how residents take part.',
    image: { src: '/images/illustrations/governance-table.png', alt: 'People discussing a housing plan at a round table', width: 1898, height: 1428 },
  },
  {
    title: 'The fund pays for approved homes',
    text: 'An approved home is funded once enough money is available. Members then hold shares in the fund. They do not own a particular home.',
    image: { src: '/images/illustrations/house.png', alt: 'A house', width: 999, height: 963 },
  },
  {
    title: 'A housing provider manages the homes',
    text: 'The provider handles applications, tenancies and repairs. Before anyone moves in, a pilot has to agree who can apply, how secure the tenancy is and how rents are reviewed.',
    image: { src: '/images/illustrations/matching-tenants.png', alt: 'Households matched with different homes', width: 1763, height: 1378 },
  },
  {
    title: 'Rent supports the homes and the fund',
    text: 'Rent has to cover running costs and repairs, and a pilot must agree how. Members share the rental income, with a target return of around 3% a year. They can take it out or put it back into the fund.',
    image: { src: '/images/illustrations/housing-fund.png', alt: 'Coins dropping into a money box shaped like a house', width: 707, height: 1095 },
  },
]

const technology = [
  {
    Icon: Layers,
    title: 'Shared, not held by us alone',
    text: 'A decentralised network keeps one record across independent computers. The fund’s rules can be published as code that treats every member the same.',
  },
  {
    Icon: ShieldCheck,
    title: 'Public where the fund is accountable',
    text: 'Total deposits, reviewed proposals, vote totals and funding decisions can be open, so members and partners can check them without asking us.',
  },
  {
    Icon: Lock,
    title: 'Private where it concerns people',
    text: 'Cryptographic proofs can show that a member is eligible, or that a vote counts once, without publishing their documents, deposit or choice.',
  },
]

const prototypeStatus = [
  {
    title: 'The prototype shows',
    items: [
      'Deposits and withdrawals, using demo funds',
      'A housing council review, followed by a member vote',
      'Fund shares issued when a home is funded',
      'Rental income paid out to members or reinvested',
    ],
  },
  {
    title: 'A pilot still needs',
    items: [
      'A way to collect and pay out real euros',
      'Money set aside for repairs, vacancies and running costs',
      'Tenancy agreements and land arrangements',
      'Independent legal, security and privacy reviews',
    ],
  },
]

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-ink relative overflow-hidden pt-[88px] pb-24">
        <div className="absolute inset-0 fs-dots opacity-50" />
        <div className="relative max-w-[1120px] mx-auto px-5 sm:px-8 text-center">
          <h1 className="font-display font-black text-[clamp(38px,4.6vw,64px)] leading-[1.04] tracking-[-.02em] text-white max-w-[820px] mx-auto">
            How Fair Squares works
          </h1>
          <p className="text-[19px] leading-[1.6] text-on-dark max-w-[680px] mx-auto mt-[22px]">
            Members fund homes together, a housing provider manages them, and the rent
            pays for upkeep and a capped return. This is our proposal, and a local pilot
            still has to test it.
          </p>
        </div>
      </section>

      {/* Funding process */}
      <section className="py-20 lg:py-24">
        <ol className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-16 lg:space-y-20">
          {steps.map(({ title, text, image }, index) => (
            <li key={title} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="flex h-[260px] items-center justify-center lg:h-[320px] lg:group-even:order-last">
                <Image {...image} alt={image.alt} className="max-h-full w-auto max-w-[85%] object-contain" sizes="(max-width: 1024px) 80vw, 480px" />
              </div>
              <div>
                <div className="flex items-center gap-3.5">
                  <span aria-hidden="true" className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-teal-700 font-display text-lg font-black text-white">
                    {index + 1}
                  </span>
                  <h2 className="font-display font-extrabold text-[clamp(26px,2.6vw,34px)] leading-[1.15] tracking-[-.01em] text-ink">{title}</h2>
                </div>
                <p className="text-[17px] leading-[1.65] text-ink-700 mt-4">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ImpactCalculator />

      {/* Technology */}
      <section id="technology" className="py-16 scroll-mt-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <h2 className="font-display font-extrabold text-[clamp(30px,3.6vw,44px)] leading-[1.18] tracking-[-.01em] text-ink">
            What the technology can do
          </h2>
          <p className="text-lg leading-relaxed text-ink-600 max-w-[720px] mt-4">
            We combine decentralised, public and private technology, so people can check
            the fund without giving up their own privacy.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px] mt-8">
            {technology.map(({ Icon, title, text }) => (
              <div key={title} className="bg-white border border-ink-200 rounded-[22px] px-7 py-[30px] shadow-[0_8px_24px_rgba(35,30,35,0.05)]">
                <div className="w-[52px] h-[52px] rounded-[14px] bg-mint flex items-center justify-center">
                  <Icon className="w-6 h-6 text-teal-700" strokeWidth={2} />
                </div>
                <h3 className="font-sans text-xl font-bold leading-[1.2] text-ink mt-5">{title}</h3>
                <p className="text-[15px] leading-[1.6] text-ink-600 mt-2.5">{text}</p>
              </div>
            ))}
          </div>
          <h3 className="text-lg font-bold text-ink mt-10">What it cannot do</h3>
          <p className="text-base leading-relaxed text-ink-700 max-w-[720px] mt-2">
            Technology cannot inspect a building, sign a tenancy or replace housing managers and
            legal checks. The prototype tests parts of this design with demo funds and test accounts,
            and some links between one member’s actions are still visible. The model does not depend
            on one network.{' '}
            <Link href="/whitepaper#technology" className="font-semibold text-teal-700 underline underline-offset-4">Read more in the whitepaper</Link>
          </p>
        </div>
      </section>

      {/* Prototype status */}
      <section id="prototype" className="py-16 scroll-mt-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <h2 className="font-display font-extrabold text-[clamp(30px,3.6vw,44px)] leading-[1.18] tracking-[-.01em] text-ink">
            What works today, and what a pilot needs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[22px] mt-8">
            {prototypeStatus.map(({ title, items }) => (
              <div key={title} className="bg-white border border-ink-200 rounded-[22px] px-7 py-[30px] shadow-[0_8px_24px_rgba(35,30,35,0.05)]">
                <h3 className="font-sans text-xl font-bold leading-[1.2] text-ink">{title}</h3>
                <ul className="list-disc pl-5 mt-4 space-y-2.5 text-[15px] leading-[1.6] text-ink-600">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-[100px]">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="bg-white border border-ink-200 rounded-[28px] px-8 py-12 sm:px-12 sm:py-14 text-center shadow-[0_18px_44px_rgba(35,30,35,0.06)]">
            <h2 className="font-display font-extrabold text-[clamp(26px,3vw,38px)] leading-[1.1] tracking-[-.01em] text-ink">
              See it for yourself
            </h2>
            <p className="text-lg leading-[1.6] text-ink-600 max-w-[560px] mx-auto mt-4 mb-[30px]">
              Try the steps in the demo, which uses no real money, or read the full
              proposal in the whitepaper.
            </p>
            <div className="flex gap-3.5 justify-center flex-wrap">
              <a
                href="https://proto.fair-squares.nl/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[9px] px-7 py-[15px] rounded-full text-base font-bold text-white bg-teal-700 shadow-[0_10px_26px_rgba(57,166,163,0.24)] transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-teal-800 hover:-translate-y-px"
              >
                Try the demo
                <ArrowUpRight className="w-[15px] h-[15px]" />
              </a>
              <Link
                href="/whitepaper"
                className="inline-flex items-center gap-[9px] px-7 py-[15px] rounded-full text-base font-bold text-ink border-[1.5px] border-ink transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-ink hover:text-white hover:-translate-y-px"
              >
                Read the whitepaper
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

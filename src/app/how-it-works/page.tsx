// src/app/how-it-works/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FlowchartLightbox } from '@/components/sections/FlowchartLightbox'
import {
  ArrowUpRight,
  ClipboardCheck,
  Layers,
  Lock,
  ShieldCheck,
  Vote,
} from '@/components/icons'

// Route segment config for static optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'How Fair Squares Works - The Journey',
  description: 'How the proposed housing fund pools money, reviews homes and gives members a say in funding decisions.',
  openGraph: {
    title: 'How Fair Squares Works - The Journey',
    description: 'How the proposed housing fund pools money, reviews homes and gives members a say in funding decisions.',
    url: '/how-it-works',
    siteName: 'Fair Squares',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Fair Squares Works - The Journey',
    description: 'How the proposed housing fund pools money, reviews homes and gives members a say in funding decisions.',
  },
  alternates: {
    canonical: '/how-it-works',
  },
}

const steps = [
  {
    number: 1,
    title: 'Housing fund',
    text: 'Verified members pool money to help finance homes. Withdrawal depends on available capital and the fund’s rules; it is not guaranteed instant access.',
    image: '/images/illustrations/invest-piggybank.png',
    alt: 'Housing fund piggy bank',
    imageWidth: 1279,
    imageHeight: 1490,
    imgClass: 'max-w-[70%]',
  },
  {
    number: 2,
    title: 'Submit a home',
    text: 'Property owners submit a valuation and building assessment. Reviewers check land and ownership terms, local housing needs, repairs and energy performance alongside the purchase cost.',
    image: '/images/illustrations/propose-housing.png',
    alt: 'Proposing a home',
    imageWidth: 1640,
    imageHeight: 1208,
    imgClass: 'max-w-[78%]',
  },
  {
    number: 4,
    title: 'Fund approved homes',
    text: 'Approved homes receive funding when capital is available. Members hold shares in the fund, rather than direct ownership of a particular home.',
    image: '/images/illustrations/ownership-distribute.png',
    alt: 'Distributing ownership',
    imageWidth: 1782,
    imageHeight: 1276,
    imgClass: 'max-w-[82%]',
  },
  {
    number: 5,
    title: 'Manage homes with residents',
    text: 'A housing provider would manage homes and tenant applications. The pilot must agree eligibility, secure tenancy terms, rent reviews, maintenance funding and residents’ role in decisions.',
    image: '/images/illustrations/matching-tenants.png',
    alt: 'Matching tenants to homes',
    imageWidth: 1763,
    imageHeight: 1378,
    imgClass: 'max-w-[82%]',
  },
]

function StepCard({ image, alt, imageWidth, imageHeight, imgClass }: (typeof steps)[number]) {
  return (
    <div className="bg-white border border-ink-200 rounded-3xl p-8 flex items-center justify-center shadow-[0_10px_30px_rgba(35,30,35,0.06)]">
      <Image
        src={image}
        alt={alt}
        width={imageWidth}
        height={imageHeight}
        className={`${imgClass} max-h-[240px] w-auto h-auto`}
        sizes="(max-width: 1024px) 80vw, 480px"
      />
    </div>
  )
}

function StepHeading({ number, title }: { number: number; title: string }) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="w-[42px] h-[42px] rounded-full bg-teal text-white font-display font-black text-lg flex items-center justify-center flex-none">
        {number}
      </span>
      <h3 className="font-display font-extrabold text-[26px] leading-[1.15] tracking-[-.01em] text-ink">{title}</h3>
    </div>
  )
}

const technology = [
  {
    Icon: Layers,
    title: 'Shared, not held by us alone',
    text: 'A decentralised network keeps one record across independent computers. Fund rules can be published as code and applied in the same way to every member.',
  },
  {
    Icon: ShieldCheck,
    title: 'Public where the fund must answer',
    text: 'Total deposits, reviewed proposals, vote totals and funding decisions can be open, so members and partners can check them without asking us.',
  },
  {
    Icon: Lock,
    title: 'Private where people are concerned',
    text: 'Cryptographic proofs can show that a member is eligible, or that a vote counts once, without publishing their documents, deposit or choice.',
  },
]

const prototypeStatus = [
  {
    title: 'What it shows',
    items: [
      'Recording member deposits and withdrawals with demo funds',
      'Housing council review followed by a member vote',
      'Fund shares issued when a home is funded',
      'Rental income paid out to members or reinvested',
    ],
  },
  {
    title: 'What a pilot still needs',
    items: [
      'Collecting and paying out real euros',
      'Money set aside for repairs, vacancies and running costs',
      'Tenancy agreements and land arrangements',
      'Independent legal, security and privacy reviews',
    ],
  },
]

export default function HowItWorksPage() {
  const [step1, step2, step4, step5] = steps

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
            A proposed funding process, from a home submitted for review to shared
            investment and long-term management. The prototype demonstrates the funding
            mechanics; a local pilot must test the real-world terms.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="pt-24 pb-10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          {/* Step 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.08fr] gap-12 items-center mb-9">
            <StepCard {...step1} />
            <div>
              <StepHeading number={step1.number} title={step1.title} />
              <p className="text-[17px] leading-[1.65] text-ink-600 mt-4">{step1.text}</p>
            </div>
          </div>

          {/* Step 2 (reversed) */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-12 items-center mb-9">
            <div className="order-2 lg:order-1">
              <StepHeading number={step2.number} title={step2.title} />
              <p className="text-[17px] leading-[1.65] text-ink-600 mt-4">{step2.text}</p>
            </div>
            <div className="order-1 lg:order-2">
              <StepCard {...step2} />
            </div>
          </div>

          {/* Step 3 with substeps */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.08fr] gap-12 items-center mb-9">
            <div className="bg-white border border-ink-200 rounded-3xl p-8 flex items-center justify-center shadow-[0_10px_30px_rgba(35,30,35,0.06)]">
              <Image
                src="/images/illustrations/governance-table.png"
                alt="Governance round table"
                width={1898}
                height={1428}
                className="max-w-[88%] max-h-[240px] w-auto h-auto"
                sizes="(max-width: 1024px) 80vw, 480px"
              />
            </div>
            <div>
              <StepHeading number={3} title="Assessment & governance" />
              <p className="text-[17px] leading-[1.65] text-ink-600 mt-4 mb-[18px]">
                The proposed process combines council review with an eligible-member vote
                before funding. Resident participation needs separate pilot rules.
              </p>
              <div className="flex flex-col gap-3">
                <div className="bg-white border border-ink-200 rounded-2xl px-[18px] py-4">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-[30px] h-[30px] rounded-lg bg-mint text-teal-700 flex items-center justify-center flex-none">
                      <ClipboardCheck className="w-4 h-4" />
                    </span>
                    <h4 className="font-sans text-[15px] font-bold leading-[1.2] text-ink">Housing council review</h4>
                  </div>
                  <p className="text-sm leading-[1.55] text-ink-600">
                    Reviewers should assess price, housing need, building condition and
                    the full budget. The prototype records their assessment.
                  </p>
                </div>
                <div className="bg-white border border-ink-200 rounded-2xl px-[18px] py-4">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-[30px] h-[30px] rounded-lg bg-mint text-teal-700 flex items-center justify-center flex-none">
                      <Vote className="w-4 h-4" />
                    </span>
                    <h4 className="font-sans text-[15px] font-bold leading-[1.2] text-ink">Member vote</h4>
                  </div>
                  <p className="text-sm leading-[1.55] text-ink-600">
                    Eligible members vote on the reviewed funding proposal.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 (reversed) */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-12 items-center mb-9">
            <div className="order-2 lg:order-1">
              <StepHeading number={step4.number} title={step4.title} />
              <p className="text-[17px] leading-[1.65] text-ink-600 mt-4">{step4.text}</p>
            </div>
            <div className="order-1 lg:order-2">
              <StepCard {...step4} />
            </div>
          </div>

          {/* Step 5 */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.08fr] gap-12 items-center">
            <StepCard {...step5} />
            <div>
              <StepHeading number={step5.number} title={step5.title} />
              <p className="text-[17px] leading-[1.65] text-ink-600 mt-4">{step5.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Prototype status */}
      <section id="prototype" className="py-16 scroll-mt-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="text-[13px] font-bold uppercase tracking-[.14em] text-teal-700">Current status</div>
          <h2 className="font-display font-extrabold text-[clamp(30px,3.6vw,44px)] leading-[1.18] tracking-[-.01em] text-ink mt-4">
            Where the prototype stands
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
          <p className="text-base leading-relaxed text-ink-700 max-w-[720px] mt-8">
            It cannot inspect a building, sign a tenancy or replace housing managers and legal
            checks. The prototype tests parts of this design with demo funds and test accounts, and
            some links between one member’s actions are still visible. The model does not depend on
            one network, and a pilot would need an independent privacy and security review.{' '}
            <Link href="/whitepaper#technology" className="font-semibold text-teal-700 underline underline-offset-4">Read more in the whitepaper</Link>
          </p>
        </div>
      </section>

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 py-10">
        <details className="border border-ink-200 rounded-[22px] overflow-hidden">
          <summary className="cursor-pointer p-6 text-lg font-bold text-ink">Earlier concept diagram and introduction video</summary>
      {/* Flowchart */}
      <section className="py-20 bg-mint">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display font-extrabold text-[clamp(26px,3vw,40px)] leading-[1.1] tracking-[-.01em] text-ink">
            Earlier concept diagram
          </h2>
          <p className="text-lg leading-[1.6] text-ink-700 max-w-[640px] mx-auto mt-4 mb-8">
            An earlier sketch of possible roles, not the current prototype specification.
            Tenant registers, notary access and multi-stakeholder voting need separate
            arrangements. Fund shares are not legal title to a home.
          </p>
          <FlowchartLightbox />
        </div>
      </section>

      {/* Video */}
      <section className="pb-24">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 text-center">
          <div className="text-[13px] font-bold uppercase tracking-[.14em] text-teal-700">Project introduction</div>
          <h2 className="font-display font-extrabold text-[clamp(26px,3vw,40px)] leading-[1.1] tracking-[-.01em] text-ink mt-4">
            Watch the project introduction
          </h2>
          <p className="text-[17px] leading-[1.6] text-ink-600 max-w-[560px] mx-auto mt-4 mb-[34px]">
            An introduction to the project. The whitepaper sets out the current model
            and pilot requirements.
          </p>
          <div className="bg-white border border-ink-200 rounded-[22px] p-3.5 shadow-[0_18px_44px_rgba(35,30,35,0.08)]">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-ink">
              <iframe
                src="https://www.youtube-nocookie.com/embed/6l1n9SsK-yc"
                title="Fair Squares introduction"
                loading="lazy"
                allow="fullscreen; picture-in-picture"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

        </details>
      </div>

      {/* CTA */}
      <section className="pb-[100px]">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="bg-white border border-ink-200 rounded-[28px] px-8 py-12 sm:px-12 sm:py-14 text-center shadow-[0_18px_44px_rgba(35,30,35,0.06)]">
            <h2 className="font-display font-extrabold text-[clamp(26px,3vw,38px)] leading-[1.1] tracking-[-.01em] text-ink">
              Explore the model
            </h2>
            <p className="text-lg leading-[1.6] text-ink-600 max-w-[560px] mx-auto mt-4 mb-[30px]">
              The demo uses test accounts and no real funds. The whitepaper describes
              the proposed fund, resident rights and the work needed for a pilot.
            </p>
            <div className="flex gap-3.5 justify-center flex-wrap">
              <a
                href="https://proto.fair-squares.nl/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[9px] px-7 py-[15px] rounded-full text-base font-bold text-white bg-teal-700 shadow-[0_10px_26px_rgba(57,166,163,0.24)] transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-teal-800 hover:-translate-y-px"
              >
                Explore the demo
                <ArrowUpRight className="w-[15px] h-[15px]" />
              </a>
              <Link
                href="/whitepaper"
                className="inline-flex items-center gap-[9px] px-7 py-[15px] rounded-full text-base font-bold text-ink border-[1.5px] border-ink transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-ink hover:text-white hover:-translate-y-px"
              >
                View the whitepaper
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

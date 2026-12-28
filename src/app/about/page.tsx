import { PilotPriorities } from '@/components/sections/PilotPriorities'
import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight, LinkedIn, Mail } from '@/components/icons'

// Route segment config for production optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'About Fair Squares | Our Mission & Team',
  description: 'Meet the team developing community-funded affordable housing, with household budgets, secure tenancies and long-term upkeep in mind.',
  openGraph: {
    title: 'About Fair Squares | Our Mission & Team',
    description: 'Meet the team developing community-funded affordable housing, with household budgets, secure tenancies and long-term upkeep in mind.',
    url: '/about',
    siteName: 'Fair Squares',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Fair Squares | Our Mission & Team',
    description: 'Meet the Fair Squares team and our approach to community-funded affordable housing.',
  },
  alternates: {
    canonical: '/about',
  },
}

const team = [
  { initials: 'I', name: 'Ilhan', focus: 'Protocol design & development' },
  { initials: 'K', name: 'Kazu', focus: 'Head of engineering' },
  { initials: 'M', name: 'Mahir', focus: 'BD & partnerships' },
]

const milestones = [
  { year: '2026', text: 'Current prototype published as open source.', source: 'https://github.com/Fair-Squares/prototype-noir', sourceLabel: 'Prototype source code' },
  { year: '2025', text: 'Fair Squares B.V. selected for the third cohort of the European Blockchain Sandbox.', source: 'https://digital-strategy.ec.europa.eu/en/news/european-blockchain-sandbox-announces-selected-projects-third-cohort', sourceLabel: 'European Commission announcement' },
  { year: '2023', text: 'Final grant milestone delivered for the earlier MVP.', source: 'https://github.com/w3f/Grant-Milestone-Delivery/blob/master/deliveries/fair_squares-milestone-5.md', sourceLabel: 'Milestone delivery record' },
  { year: '2022', text: 'Web3 Foundation grant application accepted.', source: 'https://github.com/w3f/Grants-Program/blob/master/applications/fair_squares.md', sourceLabel: 'Grant application' },
  { year: '2021', text: 'Initial development, APAC hackathon participation and the first lightpaper.', source: 'https://github.com/w3f/Grants-Program/blob/master/applications/fair_squares.md', sourceLabel: 'Project background in the grant application' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] gap-14 items-center">
          <div>
            <h1 className="font-display font-black text-[clamp(38px,4.6vw,60px)] leading-[1.04] tracking-[-.02em] text-ink">
              Housing needs come first.
            </h1>
            <p className="text-[18.5px] leading-[1.65] text-ink-600 max-w-[500px] mt-[22px]">
              We are developing a community-owned housing fund to help finance affordable homes.
              Our starting point is what residents can afford, the homes they need and the security of their tenancy.
              We want local partners to help shape the funding and management arrangements.
            </p>
          </div>
          <div className="bg-mint rounded-3xl p-9 flex items-center justify-center">
            <Image
              src="/images/illustrations/house.png"
              alt="A Fair Squares home"
              width={999}
              height={963}
              priority
              className="max-w-[66%] max-h-[280px] w-auto h-auto"
              sizes="(max-width: 1024px) 60vw, 340px"
            />
          </div>
        </div>
      </section>

      <PilotPriorities />

      {/* Team */}
      <section id="team" className="py-20">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-[600px] mx-auto mb-12">
            <h2 className="font-display font-extrabold text-[clamp(28px,3.2vw,42px)] leading-[1.1] tracking-[-.01em] text-ink">
              Team &amp; advisors
            </h2>
          </div>

          <h3 className="font-sans text-[15px] font-bold text-ink-600 text-center mb-5">
            Core team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[22px] mb-11">
            {team.map(({ initials, name, focus }) => (
              <div
                key={name}
                className="bg-white border border-ink-200 rounded-[22px] px-7 py-[34px] text-center shadow-[0_8px_24px_rgba(35,30,35,0.05)]"
              >
                <div className="w-[88px] h-[88px] mx-auto mb-[18px] rounded-full bg-teal-700 flex items-center justify-center text-white font-display font-black text-[34px]">
                  {initials}
                </div>
                <h4 className="font-display font-extrabold text-xl text-ink">{name}</h4>
                <p className="text-[15px] leading-[1.5] text-ink-600 mt-2">{focus}</p>
              </div>
            ))}
          </div>

          <h3 className="font-sans text-[15px] font-bold text-ink-600 text-center mb-5">
            Advisory board
          </h3>
          <div className="flex justify-center">
            <div className="w-[340px] max-w-full bg-white border border-ink-200 rounded-[22px] px-7 py-[34px] text-center shadow-[0_8px_24px_rgba(35,30,35,0.05)]">
              <div className="w-[88px] h-[88px] mx-auto mb-[18px] rounded-full bg-magenta flex items-center justify-center text-white font-display font-black text-[30px]">
                LR
              </div>
              <h4 className="font-display font-extrabold text-xl text-ink">Leon Rozeleur</h4>
              <p className="text-[15px] leading-[1.5] text-ink-600 mt-2">Real estate &amp; blockchain</p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="pt-5 pb-20">
        <div className="max-w-[720px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-extrabold text-[clamp(26px,3vw,38px)] leading-[1.1] tracking-[-.01em] text-ink">
              Our journey so far
            </h2>
          </div>
          <div className="border-l-2 border-ink-200 pl-[34px] ml-2 flex flex-col gap-[22px]">
            {milestones.map(({ year, text, source, sourceLabel }) => (
              <div
                key={year}
                className="relative bg-white border border-ink-200 rounded-[18px] px-[26px] py-[22px] shadow-[0_6px_18px_rgba(35,30,35,0.05)]"
              >
                <span className="absolute -left-[43px] top-6 w-4 h-4 rounded-full bg-teal border-4 border-off" />
                <div className="font-display font-black text-[22px] leading-none tracking-[-.01em] text-teal-700">{year}</div>
                <div className="text-base leading-[1.5] text-ink-700 mt-2">{text}</div>
                <a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center mt-1 text-sm text-teal-700 underline underline-offset-4">{sourceLabel}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="pb-[100px]">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="bg-mint rounded-[28px] px-8 py-12 sm:px-12 sm:py-14 text-center">
            <h2 className="font-display font-extrabold text-[clamp(26px,3vw,38px)] leading-[1.1] tracking-[-.01em] text-ink">
              Talk to us about the project
            </h2>
            <p className="text-lg leading-[1.6] text-ink-700 max-w-[560px] mx-auto mt-4 mb-[30px]">
              Discuss a housing pilot, ask about the model or follow our progress.
            </p>
            <div className="flex gap-3.5 justify-center flex-wrap">
              <a
                href="mailto:hello@fair-squares.nl"
                className="inline-flex items-center gap-[9px] px-7 py-[15px] rounded-full text-base font-bold text-white bg-teal-700 shadow-[0_10px_26px_rgba(57,166,163,0.24)] transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-teal-800 hover:-translate-y-px"
              >
                <Mail className="w-[17px] h-[17px]" />
                hello@fair-squares.nl
              </a>
              <a
                href="https://www.linkedin.com/company/fairsquares/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[9px] px-7 py-[15px] rounded-full text-base font-bold text-ink border-[1.5px] border-ink transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-ink hover:text-white hover:-translate-y-px"
              >
                <LinkedIn className="w-[17px] h-[17px]" strokeWidth={2} />
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

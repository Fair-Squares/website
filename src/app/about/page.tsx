import { PilotPriorities } from '@/components/sections/PilotPriorities'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

// Route segment config for production optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'About | Fair Squares',
  description: 'Why we are developing a community-owned fund for affordable homes, who we are and what we have done so far.',
  openGraph: {
    title: 'About | Fair Squares',
    description: 'Why we are developing a community-owned fund for affordable homes, who we are and what we have done so far.',
    url: '/about',
    siteName: 'Fair Squares',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Fair Squares',
    description: 'Why we are developing a community-owned fund for affordable homes, who we are and what we have done so far.',
  },
  alternates: {
    canonical: '/about',
  },
}

const team = [
  { initials: 'I', name: 'Ilhan', role: 'Protocol design and development' },
  { initials: 'K', name: 'Kazu', role: 'Head of engineering' },
  { initials: 'M', name: 'Mahir', role: 'Business development and partnerships' },
  { initials: 'LR', name: 'Leon Rozeleur', role: 'Advisor, real estate and blockchain' },
]

const milestones = [
  { year: '2021', text: 'We started development, took part in a hackathon and wrote our first short paper.', source: 'https://github.com/w3f/Grants-Program/blob/master/applications/fair_squares.md', sourceLabel: 'Project background' },
  { year: '2022', text: 'The Web3 Foundation accepted our grant application.', source: 'https://github.com/w3f/Grants-Program/blob/master/applications/fair_squares.md', sourceLabel: 'Grant application' },
  { year: '2023', text: 'We delivered the last grant milestone for our first prototype.', source: 'https://github.com/w3f/Grant-Milestone-Delivery/blob/master/deliveries/fair_squares-milestone-5.md', sourceLabel: 'Delivery record' },
  { year: '2025', text: 'Fair Squares B.V. was selected for the third cohort of the European Blockchain Sandbox.', source: 'https://digital-strategy.ec.europa.eu/en/news/european-blockchain-sandbox-announces-selected-projects-third-cohort', sourceLabel: 'European Commission announcement' },
  { year: '2026', text: 'We published our current prototype as open source.', source: 'https://github.com/Fair-Squares/prototype-noir', sourceLabel: 'Source code' },
]

const h2Class = 'font-display font-extrabold text-[clamp(28px,3.2vw,42px)] leading-[1.12] tracking-[-.01em] text-ink'

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] gap-14 items-center">
          <div>
            <h1 className="font-display font-black text-[clamp(38px,4.6vw,60px)] leading-[1.04] tracking-[-.02em] text-ink">
              People, not profit
            </h1>
            <p className="text-[18.5px] leading-[1.65] text-ink-600 max-w-[500px] mt-[22px]">
              A home should be a place to live before it is an investment. We are developing a
              community-owned fund that helps pay for affordable homes and caps what investors
              can earn from them.
            </p>
          </div>
          <div className="bg-mint rounded-3xl p-9 flex items-center justify-center">
            <Image
              src="/images/illustrations/matching-tenants.png"
              alt="A family, a person with a dog and a couple, each with a home"
              width={1763}
              height={1378}
              priority
              className="max-w-[84%] max-h-[320px] w-auto h-auto"
              sizes="(max-width: 1024px) 60vw, 340px"
            />
          </div>
        </div>
      </section>

      <PilotPriorities />

      {/* Team */}
      <section id="team" className="py-20 scroll-mt-20">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <h2 className={h2Class}>Who we are</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-9 mt-10">
            {team.map(({ initials, name, role }) => (
              <li key={name} className="flex items-center gap-5 sm:block">
                <div aria-hidden="true" className="flex h-[72px] w-[72px] flex-none items-center justify-center rounded-full bg-teal-700 font-display text-[26px] font-black text-white">
                  {initials}
                </div>
                <div className="sm:mt-5">
                  <h3 className="font-display text-xl font-extrabold text-ink">{name}</h3>
                  <p className="mt-1 text-base leading-[1.5] text-ink-600">{role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* History */}
      <section className="py-20 bg-white border-y border-ink-200">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[.7fr_1.3fr] gap-10 lg:gap-16 items-start">
          <div>
            <h2 className={h2Class}>What we have done so far</h2>
            <p className="text-[17px] leading-[1.6] text-ink-600 mt-4">
              You can also watch our{' '}
              <a href="https://www.youtube.com/watch?v=6l1n9SsK-yc" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline underline-offset-4">earlier introduction video</a>.
              The model has changed since then.
            </p>
          </div>
          <ol>
            {milestones.map(({ year, text, source, sourceLabel }) => (
              <li key={year} className="grid gap-x-8 border-t border-ink-200 py-5 sm:grid-cols-[72px_1fr]">
                <div className="font-display text-[22px] font-black leading-[1.3] text-teal-700">{year}</div>
                <div>
                  <p className="text-[17px] leading-[1.55] text-ink">{text}</p>
                  <a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-teal-700 underline underline-offset-4">{sourceLabel}</a>
                </div>
              </li>
            ))}
            <li className="grid gap-x-8 border-t border-ink-200 pt-5 sm:grid-cols-[72px_1fr]">
              <div className="font-display text-[22px] font-black leading-[1.3] text-magenta">Next</div>
              <div>
                <p className="text-[17px] leading-[1.55] text-ink">A first pilot, with residents and housing partners in one neighbourhood.</p>
                <Link href="/find-us" className="mt-5 inline-flex items-center rounded-full bg-magenta px-7 py-[15px] text-base font-bold text-white transition-colors hover:bg-magenta-600">
                  Discuss a pilot
                </Link>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </>
  )
}

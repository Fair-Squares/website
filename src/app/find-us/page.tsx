// src/app/find-us/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpen,
  Code,
  GitHub,
  Mail,
  MapPin,
  LinkedIn,
  Users,
} from '@/components/icons'

// Route segment config for static optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Contact | Fair Squares',
  description: "Contact Fair Squares about a housing pilot, the proposed fund or contributing to the project.",
  openGraph: {
    title: 'Contact | Fair Squares',
    description: "Contact Fair Squares about a housing pilot, the proposed fund or contributing to the project.",
    url: '/find-us',
    siteName: 'Fair Squares',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Fair Squares',
    description: "Discuss a housing pilot or ask about the proposed Fair Squares fund.",
  },
  alternates: {
    canonical: '/find-us',
  },
}

const channelCard =
  'flex gap-5 items-start bg-white border border-ink-200 rounded-[22px] p-[30px] shadow-[0_8px_24px_rgba(35,30,35,0.05)] transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:-translate-y-[3px] hover:shadow-[0_16px_36px_rgba(35,30,35,0.08)]'

export default function FindUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] gap-14 items-center">
          <div>
            <h1 className="font-display font-black text-[clamp(38px,4.6vw,60px)] leading-[1.04] tracking-[-.02em] text-ink">
              Talk to the team
            </h1>
            <p className="text-[18.5px] leading-[1.65] text-ink-600 max-w-[500px] mt-[22px]">
              Talk to us about a local housing pilot, the proposed fund or contributing
              to the project. We welcome residents, housing providers, municipalities
              and prospective members.
            </p>
            <div className="flex gap-3.5 mt-[34px] flex-wrap">
              <a
                href="mailto:hello@fair-squares.nl"
                className="inline-flex items-center gap-[9px] px-7 py-[15px] rounded-full text-base font-bold text-white bg-magenta shadow-[0_10px_26px_rgba(191,19,99,0.24)] transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-magenta-600 hover:-translate-y-px"
              >
                <Mail className="w-[17px] h-[17px]" />
                hello@fair-squares.nl
              </a>
            </div>
          </div>
          <div className="bg-mint rounded-3xl p-9 flex items-center justify-center">
            <Image
              src="/images/illustrations/governance-table.png"
              alt="Illustration of a community discussion"
              width={1898}
              height={1428}
              priority
              className="max-w-[84%] max-h-[320px] w-auto h-auto"
              sizes="(max-width: 1024px) 70vw, 440px"
            />
          </div>
        </div>
      </section>

      {/* Channels */}
      <section className="py-10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="max-w-[560px] mb-9">
            <h2 className="font-display font-extrabold text-[clamp(26px,3vw,38px)] leading-[1.1] tracking-[-.01em] text-ink">
              Choose a contact channel
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[22px]">
            <a
              href="https://www.linkedin.com/company/fairsquares/"
              target="_blank"
              rel="noopener noreferrer"
              className={channelCard}
            >
              <div className="w-12 h-12 rounded-[13px] bg-mint text-teal-700 flex items-center justify-center flex-none">
                <LinkedIn className="w-[23px] h-[23px]" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[19px] leading-[1.2] text-ink">Project updates</h3>
                <p className="text-[15px] leading-[1.55] text-ink-600 mt-2">
                  Follow the Fair Squares company page for news about the project.
                </p>
                <span className="inline-flex items-center gap-1.5 mt-3.5 text-sm font-bold text-teal-700">
                  Follow us on LinkedIn
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                </span>
              </div>
            </a>

            <a
              href="https://github.com/Fair-Squares/prototype-noir"
              target="_blank"
              rel="noopener noreferrer"
              className={channelCard}
            >
              <div className="w-12 h-12 rounded-[13px] bg-mint text-teal-700 flex items-center justify-center flex-none">
                <GitHub className="w-[23px] h-[23px]" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[19px] leading-[1.2] text-ink">Project code</h3>
                <p className="text-[15px] leading-[1.55] text-ink-600 mt-2">
                  Explore the open-source prototype or contact the
                  team about contributing. It is not ready for real funds.
                </p>
                <span className="inline-flex items-center gap-1.5 mt-3.5 text-sm font-bold text-teal-700">
                  View the prototype on GitHub
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                </span>
              </div>
            </a>

            <a href="mailto:hello@fair-squares.nl" className={channelCard}>
              <div className="w-12 h-12 rounded-[13px] bg-magenta-50 text-magenta flex items-center justify-center flex-none">
                <Mail className="w-[23px] h-[23px]" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[19px] leading-[1.2] text-ink">Write to us</h3>
                <p className="text-[15px] leading-[1.55] text-ink-600 mt-2">
                  For partnerships, press or anything that needs a longer conversation,
                  email us directly.
                </p>
                <span className="inline-flex items-center gap-1.5 mt-3.5 text-sm font-bold text-magenta">
                  hello@fair-squares.nl
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                </span>
              </div>
            </a>

            <Link href="/whitepaper" className={channelCard}>
              <div className="w-12 h-12 rounded-[13px] bg-mint text-teal-700 flex items-center justify-center flex-none">
                <BookOpen className="w-[23px] h-[23px]" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-[19px] leading-[1.2] text-ink">Go deeper</h3>
                <p className="text-[15px] leading-[1.55] text-ink-600 mt-2">
                  Read about affordability, funding, resident rights and the work needed
                  for a local pilot.
                </p>
                <span className="inline-flex items-center gap-1.5 mt-3.5 text-sm font-bold text-teal-700">
                  Read the whitepaper
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.4} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Where we are */}
      <section className="pt-10 pb-[100px]">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="bg-mint rounded-[28px] px-8 py-12 sm:px-12 sm:py-[52px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[52px] items-center">
              <div>
                <h2 className="font-display font-extrabold text-[clamp(24px,2.8vw,36px)] leading-[1.12] tracking-[-.01em] text-ink">
                  Based in the Netherlands
                </h2>
                <p className="text-[17px] leading-[1.65] text-ink-700 mt-[18px]">
                  Our team has roots in the Netherlands and works with a wider community.
                  Email us about pilot proposals or questions about the project.
                </p>
              </div>
              <div className="flex flex-col gap-3.5">
                <div className="flex gap-4 items-center bg-white rounded-2xl px-[22px] py-[18px]">
                  <div className="w-[42px] h-[42px] rounded-[11px] bg-teal-50 text-teal-700 flex items-center justify-center flex-none">
                    <MapPin className="w-[21px] h-[21px]" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-[15px] font-bold leading-[1.2] text-ink">Based in the Netherlands</div>
                    <div className="text-sm leading-[1.4] text-ink-600 mt-[3px]">working with a wider community</div>
                  </div>
                </div>
                <div className="flex gap-4 items-center bg-white rounded-2xl px-[22px] py-[18px]">
                  <div className="w-[42px] h-[42px] rounded-[11px] bg-teal-50 text-teal-700 flex items-center justify-center flex-none">
                    <Users className="w-[21px] h-[21px]" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-[15px] font-bold leading-[1.2] text-ink">Write to the team</div>
                    <div className="text-sm leading-[1.4] text-ink-600 mt-[3px]">hello@fair-squares.nl</div>
                  </div>
                </div>
                <div className="flex gap-4 items-center bg-white rounded-2xl px-[22px] py-[18px]">
                  <div className="w-[42px] h-[42px] rounded-[11px] bg-teal-50 text-teal-700 flex items-center justify-center flex-none">
                    <Code className="w-[21px] h-[21px]" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-[15px] font-bold leading-[1.2] text-ink">Open-source prototype</div>
                    <div className="text-sm leading-[1.4] text-ink-600 mt-[3px]">MIT-licensed code on GitHub</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

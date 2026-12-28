// src/app/find-us/page.tsx
import type { Metadata } from 'next'
import Image from 'next/image'
import { GitHub, LinkedIn, Mail } from '@/components/icons'

// Route segment config for static optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Contact | Fair Squares',
  description: 'Contact Fair Squares about a housing pilot, the proposed fund or the open-source prototype.',
  openGraph: {
    title: 'Contact | Fair Squares',
    description: 'Contact Fair Squares about a housing pilot, the proposed fund or the open-source prototype.',
    url: '/find-us',
    siteName: 'Fair Squares',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Fair Squares',
    description: 'Contact Fair Squares about a housing pilot, the proposed fund or the open-source prototype.',
  },
  alternates: {
    canonical: '/find-us',
  },
}

const EMAIL = 'hello@fair-squares.nl'

const topics = [
  {
    title: 'You need an affordable home',
    text: 'We do not have homes to rent yet. Your experience still helps us: tell us where you live and what makes it hard to find or keep a home.',
    subject: 'My housing situation',
  },
  {
    title: 'You own or manage homes',
    text: 'Tell us where the homes are, how many there are, what condition they are in and who should live there.',
    subject: 'Homes for a pilot',
  },
  {
    title: 'You work for a municipality or housing organisation',
    text: 'Tell us about the housing need in your area, and any land or support a pilot could use.',
    subject: 'A local housing pilot',
  },
  {
    title: 'You want to become a member',
    text: 'The fund is not open and we do not accept money yet. We can tell you how it would work and where we are now.',
    subject: 'Becoming a member',
  },
]

const h2Class = 'font-display font-extrabold text-[clamp(28px,3.2vw,42px)] leading-[1.12] tracking-[-.01em] text-ink'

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
              We are a small team in the Netherlands, and we are looking for partners for a first
              housing pilot. Send us an email, whether you have a plan or only a question.
            </p>
            <div className="flex gap-3.5 mt-[34px] flex-wrap">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-[9px] px-7 py-[15px] rounded-full text-base font-bold text-white bg-magenta shadow-[0_10px_26px_rgba(191,19,99,0.24)] transition-[background-color,color,border-color,box-shadow,transform] duration-150 hover:bg-magenta-600 hover:-translate-y-px"
              >
                <Mail className="w-[17px] h-[17px]" />
                {EMAIL}
              </a>
            </div>
          </div>
          <div className="bg-mint rounded-3xl p-9 flex items-center justify-center">
            <Image
              src="/images/illustrations/governance-table.png"
              alt="Four people talking around a table with model houses"
              width={1898}
              height={1428}
              priority
              className="max-w-[84%] max-h-[320px] w-auto h-auto"
              sizes="(max-width: 1024px) 70vw, 440px"
            />
          </div>
        </div>
      </section>

      {/* What to write about */}
      <section className="py-16 lg:py-20 bg-white border-y border-ink-200">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[.7fr_1.3fr] gap-10 lg:gap-16 items-start">
          <h2 className={h2Class}>What to tell us</h2>
          <ul>
            {topics.map(({ title, text, subject }) => (
              <li key={title} className="border-t border-ink-200 py-7 first:border-t-0 first:pt-0 last:pb-0">
                <h3 className="text-xl font-bold leading-[1.3] text-ink">{title}</h3>
                <p className="text-[17px] leading-[1.6] text-ink-700 mt-2">{text}</p>
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`} className="mt-1 inline-flex min-h-11 items-center font-semibold text-teal-700 underline underline-offset-4">
                  Email us about this
                  <span className="sr-only">: {subject}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other channels */}
      <section className="py-16">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[.7fr_1.3fr] gap-10 lg:gap-16 items-start">
          <h2 className={h2Class}>Follow the project</h2>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <a href="https://www.linkedin.com/company/fairsquares/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-lg font-bold text-teal-700 underline underline-offset-4">
                <LinkedIn className="h-6 w-6" /> LinkedIn
              </a>
              <p className="text-base leading-[1.6] text-ink-700 mt-1">News about the project.</p>
            </div>
            <div>
              <a href="https://github.com/Fair-Squares/prototype-noir" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 text-lg font-bold text-teal-700 underline underline-offset-4">
                <GitHub className="h-6 w-6" /> GitHub
              </a>
              <p className="text-base leading-[1.6] text-ink-700 mt-1">The code of the prototype. Contributions and questions are welcome.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

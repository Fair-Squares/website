import Link from 'next/link'
import Image from 'next/image'
import { GitHub, LinkedIn, Twitter } from '@/components/icons'

const DEMO_URL = 'https://proto.fair-squares.nl/'

const columns = [
  {
    title: 'The model',
    links: [
      { href: '/how-it-works', label: 'How it works' },
      { href: '/whitepaper', label: 'Whitepaper' },
      { href: DEMO_URL, label: 'Demo (no real money)' },
    ],
  },
  {
    title: 'The project',
    links: [
      { href: '/housing-stats', label: 'Housing data' },
      { href: '/about', label: 'About us' },
      { href: '/find-us', label: 'Contact' },
    ],
  },
]

const socials = [
  { href: 'https://github.com/Fair-Squares', label: 'GitHub', Icon: GitHub },
  { href: 'https://x.com/FairSquares', label: 'X', Icon: Twitter },
  { href: 'https://www.linkedin.com/company/fairsquares/', label: 'LinkedIn', Icon: LinkedIn },
]

export function Footer() {
  return (
    <footer className="bg-ink text-white pt-[72px] pb-9">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-10">
          <div>
            <Image
              src="/images/logo-light.png"
              alt="Fair Squares"
              width={330}
              height={86}
              className="h-[30px] w-auto"
            />
            <p className="text-[15px] leading-relaxed text-on-dark/85 mt-5 max-w-[280px]">
              Community-owned affordable housing. People, not profit.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-[10px] bg-white/[.08] flex items-center justify-center transition-colors hover:bg-white/[.16]"
                >
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-base font-bold text-teal mb-2">{title}</h2>
              <ul>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      {...(href === DEMO_URL ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex min-h-11 items-center text-base text-on-dark/85 hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-[52px] border-t border-white/10 pt-[26px] text-sm text-on-dark/70">
          © {new Date().getFullYear()} Fair Squares
        </p>
      </div>
    </footer>
  )
}

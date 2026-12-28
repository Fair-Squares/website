import Link from 'next/link'
import Image from 'next/image'
import { GitHub, LinkedIn, Twitter } from '@/components/icons'

const socials = [
  { href: 'https://github.com/Fair-Squares', label: 'GitHub', Icon: GitHub },
  { href: 'https://x.com/FairSquares', label: 'X', Icon: Twitter },
  { href: 'https://www.linkedin.com/company/fairsquares/', label: 'LinkedIn', Icon: LinkedIn },
]

export function Footer() {
  return (
    <footer className="bg-ink text-white pt-[72px] pb-9">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <Image
              src="/images/logo-light.png"
              alt="Fair Squares"
              width={330}
              height={86}
              className="h-[30px] w-auto"
            />
            <p className="text-[15px] leading-relaxed text-on-dark/85 mt-5 max-w-[280px]">
              Community-funded affordable housing. Shared funding, capped returns and local participation.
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

          <div>
            <div className="text-[13px] font-bold uppercase tracking-[.1em] text-teal mb-[18px]">Explore</div>
            <div className="flex flex-col gap-[13px] items-start">
              <Link href="/" className="text-[15px] text-on-dark/80 hover:text-on-dark">The model</Link>
              <Link href="/how-it-works" className="text-[15px] text-on-dark/80 hover:text-on-dark">How it works</Link>
              <Link href="/housing-stats" className="text-[15px] text-on-dark/80 hover:text-on-dark">Housing data</Link>
              <a href="https://proto.fair-squares.nl/" target="_blank" rel="noopener noreferrer" className="text-[15px] text-on-dark/80 hover:text-on-dark">Try the demo</a>
            </div>
          </div>

          <div>
            <div className="text-[13px] font-bold uppercase tracking-[.1em] text-teal mb-[18px]">Community</div>
            <div className="flex flex-col gap-[13px] items-start">
              <Link href="/whitepaper" className="text-[15px] text-on-dark/80 hover:text-on-dark">Whitepaper</Link>
              <a href="https://github.com/Fair-Squares" target="_blank" rel="noopener noreferrer" className="text-[15px] text-on-dark/80 hover:text-on-dark">GitHub</a>
              <a href="https://www.linkedin.com/company/fairsquares/" target="_blank" rel="noopener noreferrer" className="text-[15px] text-on-dark/80 hover:text-on-dark">LinkedIn</a>
            </div>
          </div>

          <div>
            <div className="text-[13px] font-bold uppercase tracking-[.1em] text-teal mb-[18px]">About</div>
            <div className="flex flex-col gap-[13px] items-start">
              <Link href="/about" className="text-[15px] text-on-dark/80 hover:text-on-dark">Our mission</Link>
              <Link href="/about#team" className="text-[15px] text-on-dark/80 hover:text-on-dark">Team &amp; advisors</Link>
              <Link href="/find-us" className="text-[15px] text-on-dark/80 hover:text-on-dark">Contact</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-[52px] pt-[26px] flex flex-wrap justify-between items-center gap-3.5">
          <div className="text-[13px] text-on-dark/55">
            © {new Date().getFullYear()} Fair Squares · Community-funded affordable housing
          </div>
          <a
            href="https://proto.fair-squares.nl/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-on-dark/55 hover:text-white transition-colors"
          >
            Try the demo (no real funds)
          </a>
        </div>
      </div>
    </footer>
  )
}

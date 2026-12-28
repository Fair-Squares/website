// src/app/page.tsx
import type { Metadata } from 'next'
import { HomeHero } from '@/components/sections/HomeHero'
import { CrisisStats } from '@/components/sections/CrisisStats'
import { HowSteps } from '@/components/sections/HowSteps'
import { ImpactCalculator } from '@/components/sections/ImpactCalculator'
import { OpenRecords } from '@/components/sections/OpenRecords'
import { HousingPartners } from '@/components/sections/HousingPartners'
import { ClosingCta } from '@/components/sections/ClosingCta'

// Route segment config for production optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Fair Squares | Community-funded affordable housing',
  description: 'A community-owned housing fund in development. Shared funding, capped rental returns and local participation to address housing inequality.',
  openGraph: {
    title: 'Fair Squares | Community-funded affordable housing',
    description: 'A community-owned housing fund in development. Shared funding, capped rental returns and local participation to address housing inequality.',
    url: '/',
    siteName: 'Fair Squares',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fair Squares | Community-funded affordable housing',
    description: 'A community-owned housing fund in development. Shared funding, capped rental returns and local participation to address housing inequality.',
  },
  alternates: {
    canonical: '/',
  },
}

export default function Page() {
  return (
    <>
      <HomeHero />
      <CrisisStats />
      <HowSteps />
      <OpenRecords />
      <HousingPartners />
      <section id="calculator" className="max-w-[1120px] mx-auto px-5 sm:px-8 py-12 scroll-mt-24">
        <details className="border border-ink-200 rounded-[22px] overflow-hidden">
          <summary className="cursor-pointer p-6 text-lg font-bold text-ink">Explore an example funding scenario</summary>
          <ImpactCalculator />
        </details>
      </section>
      <ClosingCta />
    </>
  )
}

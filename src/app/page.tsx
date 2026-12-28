// src/app/page.tsx
import type { Metadata } from 'next'
import { HomeHero } from '@/components/sections/HomeHero'
import { CrisisStats } from '@/components/sections/CrisisStats'
import { HowSteps } from '@/components/sections/HowSteps'
import { OpenRecords } from '@/components/sections/OpenRecords'
import { HousingPartners } from '@/components/sections/HousingPartners'

// Route segment config for production optimization
export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'Fair Squares | Community-funded affordable housing',
  description: 'We are developing a community-owned fund for affordable homes, with shared decisions and a capped return.',
  openGraph: {
    title: 'Fair Squares | Community-funded affordable housing',
    description: 'We are developing a community-owned fund for affordable homes, with shared decisions and a capped return.',
    url: '/',
    siteName: 'Fair Squares',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fair Squares | Community-funded affordable housing',
    description: 'We are developing a community-owned fund for affordable homes, with shared decisions and a capped return.',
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
    </>
  )
}

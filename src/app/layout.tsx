// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { JsonLd, ORGANIZATION_ID, SITE_URL } from '@/components/JsonLd'
import { nexa, dmSans } from '@/lib/fonts'
import { Analytics } from "@vercel/analytics/next"

const siteData = {
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'Fair Squares',
      legalName: 'Fair Squares B.V.',
      url: SITE_URL,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      email: 'hello@fair-squares.nl',
      description: 'Fair Squares is developing a community-owned fund that helps pay for affordable homes, with shared decisions and a capped return.',
      address: { '@type': 'PostalAddress', addressCountry: 'NL' },
      sameAs: [
        'https://github.com/Fair-Squares',
        'https://www.linkedin.com/company/fairsquares/',
        'https://x.com/FairSquares',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Fair Squares',
      url: SITE_URL,
      inLanguage: 'en-GB',
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
}

export const metadata: Metadata = {
  title: 'Fair Squares | Community-funded affordable housing',
  description: 'We are developing a community-owned fund for affordable homes, with shared decisions and a capped return.',
  applicationName: 'Fair Squares',
  authors: { name: 'Fair Squares' },
  keywords: ['affordable housing', 'housing inequality', 'community housing', 'housing finance', 'resident participation'],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://fair-squares.nl'),
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Fair Squares',
  },
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
}

// Viewport metadata is now defined separately in Next.js
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F7F9F8' },
    { media: '(prefers-color-scheme: dark)', color: '#231E23' },
  ],
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en-GB"
      className={`scroll-smooth ${nexa.variable} ${dmSans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans antialiased">
        <JsonLd data={siteData} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-ink focus:p-4">Skip to content</a>
        <Navigation />
        <main id="main">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}

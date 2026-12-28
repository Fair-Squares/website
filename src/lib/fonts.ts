import { DM_Sans } from 'next/font/google'
import localFont from 'next/font/local'

// Display face for headings, the wordmark and big numbers. Nexa is a commercial
// font licensed to Fair Squares and is not covered by this repository's licence.
export const nexa = localFont({
  src: [
    { path: '../fonts/NexaHeavy.woff2', weight: '700 800', style: 'normal' },
    { path: '../fonts/NexaBlack.otf', weight: '900', style: 'normal' },
  ],
  variable: '--font-nexa',
  display: 'swap',
})

export const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

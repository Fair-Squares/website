import { DM_Sans } from 'next/font/google'

// Stand-in for Nexa when the licensed files are not available.
export const nexa = DM_Sans({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-nexa',
  display: 'swap',
})

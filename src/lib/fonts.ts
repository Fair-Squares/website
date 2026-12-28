import { DM_Sans } from 'next/font/google'

// Display face for headings, the wordmark and big numbers. display.ts is
// written by scripts/prepare-fonts.mjs: Nexa when licensed, DM Sans otherwise.
export { nexa } from '@/fonts/display'

export const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

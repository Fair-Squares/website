import localFont from 'next/font/local'

// Nexa (Heavy 700–800, Black 900) is licensed to Fair Squares and is not in this repository.
export const nexa = localFont({
  src: [
    { path: './files/NexaHeavy.woff2', weight: '700 800', style: 'normal' },
    { path: './files/NexaBlack.otf', weight: '900', style: 'normal' },
  ],
  variable: '--font-nexa',
  display: 'swap',
})

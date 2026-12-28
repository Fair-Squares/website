import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

const publicFile = (path: string) => readFile(join(process.cwd(), 'public', path))

/** Share image used by every route's opengraph-image.tsx. */
export async function renderOgCard(title: string) {
  // Licensed font, absent from public checkouts; next/og then uses its default face.
  const nexaBlack = await readFile(join(process.cwd(), 'src/fonts/files/NexaBlack.otf')).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  const [logo, illustration] = await Promise.all([
    publicFile('images/logo-charcoal.png'),
    publicFile('images/illustrations/housing-fund.png'),
  ])
  const dataUrl = (file: Buffer) => `data:image/png;base64,${file.toString('base64')}`

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#F7F9F8', color: '#231E23', fontFamily: 'Nexa' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 780, padding: '72px 48px 72px 72px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl(logo)} alt="" width={292} height={76} />
          <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.04, letterSpacing: '-0.02em' }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 28, color: '#266F6D' }}>fair-squares.nl</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 420, background: '#DEEEEA' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUrl(illustration)} alt="" width={284} height={440} />
        </div>
      </div>
    ),
    { ...ogSize, fonts: nexaBlack ? [{ name: 'Nexa', data: nexaBlack, weight: 900, style: 'normal' }] : undefined },
  )
}

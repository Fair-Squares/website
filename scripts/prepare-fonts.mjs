// Nexa is a commercial font, so its files are not in this repository.
// With NEXA_FONTS_URL and NEXA_FONTS_TOKEN set, download them from private storage.
// Without them, use DM Sans, except in production, where the build stops.
import { access, copyFile, mkdir, writeFile } from 'node:fs/promises'

const root = new URL('../src/fonts/', import.meta.url)
const files = ['NexaHeavy.woff2', 'NexaBlack.otf']
const { NEXA_FONTS_URL: url, NEXA_FONTS_TOKEN: token, VERCEL_ENV } = process.env

const present = async (name) => access(new URL(`files/${name}`, root)).then(() => true, () => false)
let licensed = (await Promise.all(files.map(present))).every(Boolean)

if (!licensed && url && token) {
  await mkdir(new URL('files/', root), { recursive: true })
  for (const name of files) {
    const response = await fetch(`${url.replace(/\/$/, '')}/${name}`, { headers: { Authorization: `Bearer ${token}` } })
    if (!response.ok) throw new Error(`Could not download ${name}: HTTP ${response.status}`)
    await writeFile(new URL(`files/${name}`, root), Buffer.from(await response.arrayBuffer()))
  }
  licensed = true
}
if (!licensed && VERCEL_ENV === 'production') {
  throw new Error('Nexa is missing. Set NEXA_FONTS_URL and NEXA_FONTS_TOKEN for production builds.')
}

await copyFile(new URL(licensed ? 'display.nexa.ts' : 'display.fallback.ts', root), new URL('display.ts', root))
console.log(licensed ? 'Display font: Nexa' : 'Display font: DM Sans (Nexa not available)')

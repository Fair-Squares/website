import { ogContentType, ogSize, renderOgCard } from '@/lib/ogCard'

const title = 'Housing costs and inequality in the EU'

export const alt = `Fair Squares: ${title}`
export const size = ogSize
export const contentType = ogContentType

export default function OpengraphImage() {
  return renderOgCard(title)
}

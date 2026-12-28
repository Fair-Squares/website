import { ogContentType, ogSize, renderOgCard } from '@/lib/ogCard'

const title = 'Talk to the team'

export const alt = `Fair Squares: ${title}`
export const size = ogSize
export const contentType = ogContentType

export default function OpengraphImage() {
  return renderOgCard(title)
}

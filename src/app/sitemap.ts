import type { MetadataRoute } from 'next'

const BASE_URL = 'https://fair-squares.nl'

// Change a page's date when its content changes. Search engines ignore dates that are always new.
const pages = [
  { path: '', lastModified: '2026-12-28' },
  { path: '/how-it-works', lastModified: '2026-12-28' },
  { path: '/housing-stats', lastModified: '2026-12-28' },
  { path: '/whitepaper', lastModified: '2026-12-28' },
  { path: '/about', lastModified: '2026-12-28' },
  { path: '/find-us', lastModified: '2026-12-28' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, lastModified }) => ({ url: `${BASE_URL}${path}`, lastModified }))
}

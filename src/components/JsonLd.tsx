export const SITE_URL = 'https://fair-squares.nl'
export const ORGANIZATION_ID = `${SITE_URL}/#organization`

/** Schema.org data that tells search engines and AI assistants what a page is about. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Escape "<" so that no value can close the script element.
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

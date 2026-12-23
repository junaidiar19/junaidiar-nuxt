export interface SitemapEntry {
  loc: string
  lastmod?: string
  changefreq?: 'daily' | 'weekly' | 'monthly'
  priority?: number
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * Generates an XML sitemap string from a base URL and route entries.
 */
export function buildSitemapXml(baseUrl: string, entries: SitemapEntry[]): string {
  const cleanBase = baseUrl.replace(/\/+$/, '')

  const urls = entries
    .map((entry) => {
      const fullLoc = entry.loc.startsWith('http')
        ? entry.loc
        : `${cleanBase}${entry.loc.startsWith('/') ? entry.loc : `/${entry.loc}`}`

      const parts = [`    <loc>${escapeXml(fullLoc)}</loc>`]
      if (entry.lastmod) parts.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`)
      if (entry.changefreq) parts.push(`    <changefreq>${entry.changefreq}</changefreq>`)
      if (typeof entry.priority === 'number') parts.push(`    <priority>${entry.priority.toFixed(1)}</priority>`)

      return `  <url>\n${parts.join('\n')}\n  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

import { describe, expect, it } from 'vitest'
import { buildSitemapXml } from '~/utils/seo'

describe('seo sitemap builder', () => {
  it('builds valid XML urlset with normalized base URL and escaped characters', () => {
    const xml = buildSitemapXml('https://junaidi.web.id/', [
      { loc: '/', changefreq: 'weekly', priority: 1.0 },
      { loc: '/articles/hello&world', lastmod: '2026-12-15', priority: 0.8 },
    ])

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>')
    expect(xml).toContain('<loc>https://junaidi.web.id/</loc>')
    expect(xml).toContain('<loc>https://junaidi.web.id/articles/hello&amp;world</loc>')
    expect(xml).toContain('<lastmod>2026-12-15</lastmod>')
    expect(xml).toContain('<priority>1.0</priority>')
  })
})

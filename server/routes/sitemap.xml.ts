import { queryCollection } from '@nuxt/content/server'
import { buildSitemapXml, type SitemapEntry } from '~/utils/seo'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = config.public.siteUrl || 'https://junaidi.web.id'

  const staticEntries: SitemapEntry[] = [
    { loc: '/', changefreq: 'weekly', priority: 1.0 },
    { loc: '/about', changefreq: 'monthly', priority: 0.8 },
    { loc: '/projects', changefreq: 'monthly', priority: 0.9 },
    { loc: '/tools', changefreq: 'monthly', priority: 0.8 },
    { loc: '/articles', changefreq: 'weekly', priority: 0.9 },
    { loc: '/contact', changefreq: 'monthly', priority: 0.7 },
  ]

  let articleEntries: SitemapEntry[]
  try {
    const articles = await queryCollection(event, 'articles')
      .select('path', 'date', 'published')
      .where('published', '=', true)
      .order('date', 'DESC')
      .all()

    articleEntries = articles.map(article => ({
      loc: article.path,
      lastmod: article.date,
      changefreq: 'monthly',
      priority: 0.8,
    }))
  } catch {
    articleEntries = []
  }

  const xml = buildSitemapXml(siteUrl, [...staticEntries, ...articleEntries])

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})

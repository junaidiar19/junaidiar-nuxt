export interface PageSeoOptions {
  title: () => string
  description: () => string
  path?: string
  type?: 'website' | 'article'
  publishedTime?: string
  author?: string
  jsonLd?: () => Record<string, unknown> | Record<string, unknown>[]
}

/**
 * Configures canonical URL, Open Graph, Twitter Card, and optional JSON-LD structured data.
 */
export function usePageSeo(options: PageSeoOptions) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const siteUrl = (config.public.siteUrl || 'https://junaidi.web.id').replace(/\/+$/, '')

  const resolvedPath = computed(() => {
    const raw = options.path ?? route.path
    return raw === '/' ? '' : raw
  })

  const canonicalUrl = computed(() => `${siteUrl}${resolvedPath.value}`)
  const ogImageUrl = `${siteUrl}/img/og-image.jpeg`

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: () => canonicalUrl.value,
    ogType: options.type ?? 'website',
    ogSiteName: 'Junaidi A. Rahman',
    ogImage: ogImageUrl,
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: ogImageUrl,
    ...(options.publishedTime ? { articlePublishedTime: options.publishedTime } : {}),
    ...(options.author ? { articleAuthor: [options.author] } : {}),
  })

  useHead(() => {
    const scripts = options.jsonLd
      ? [
          {
            type: 'application/ld+json' as const,
            innerHTML: JSON.stringify(options.jsonLd()),
          },
        ]
      : []

    return {
      link: [{ rel: 'canonical', href: canonicalUrl.value }],
      script: scripts,
    }
  })
}

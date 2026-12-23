import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    articles: defineCollection({
      type: 'page',
      source: 'articles/**/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.string(),
        category: z.string(),
        readTime: z.string(),
        lang: z.enum(['id', 'en']).default('id'),
        translationKey: z.string().optional(),
        tags: z.array(z.string()).default([]),
        published: z.boolean().default(true),
      }),
    }),
  },
})

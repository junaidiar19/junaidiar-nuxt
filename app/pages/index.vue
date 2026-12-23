<script setup lang="ts">
const { t } = useLang()
const { contact, yearsOfExperience, projects } = usePortfolio()

const { data: latestArticles } = await useAsyncData('home-latest-articles', () =>
  queryCollection('articles')
    .where('published', '=', true)
    .order('date', 'DESC')
    .limit(3)
    .all(),
)

const featuredProjects = computed(() => projects.slice(0, 2))

useHead({
  link: [
    { rel: 'canonical', href: 'https://junaidi.web.id' },
  ],
})

useSeoMeta({
  title: () => t.value.seo.title,
  description: () => t.value.seo.description,
  ogTitle: () => t.value.seo.title,
  ogDescription: () => t.value.seo.ogDescription,
  ogImage: '/img/og-image.jpeg',
  ogImageType: 'image/jpeg',
  ogType: 'website',
  ogUrl: 'https://junaidi.web.id',
  twitterCard: 'summary_large_image',
  twitterTitle: () => t.value.seo.title,
  twitterDescription: () => t.value.seo.ogDescription,
  twitterImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main>
    <LandingHero :years="yearsOfExperience" />
    <LandingJourney />
    <LandingExpertise :years="yearsOfExperience" />
    <LandingAiWorkflow />
    <LandingProjects :projects="featuredProjects" show-view-all />
    <LandingLatestArticles v-if="latestArticles?.length" :articles="latestArticles" />
    <LandingCta :contact="contact" />
  </main>
</template>

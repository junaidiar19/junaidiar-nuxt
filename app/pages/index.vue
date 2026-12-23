<script setup lang="ts">
const { t } = useLang()
const { contact, yearsOfExperience, projects } = usePortfolio()

const { data: latestArticles } = await useAsyncData(
  'home-latest-articles',
  () =>
    queryCollection('articles')
      .where('published', '=', true)
      .order('date', 'DESC')
      .limit(3)
      .all(),
  {
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
  },
)

const featuredProjects = computed(() => projects.filter(p => p.featured).slice(0, 3))

usePageSeo({
  title: () => t.value.seo.title,
  description: () => t.value.seo.description,
  path: '/',
  jsonLd: () => [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Junaidi Abdul Rahman',
      alternateName: 'Junaidi A. Rahman',
      url: 'https://junaidi.web.id',
      image: 'https://junaidi.web.id/img/junaidi-new.jpg',
      jobTitle: 'Software Engineer & Backend Developer',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Banjarmasin',
        addressRegion: 'South Kalimantan',
        addressCountry: 'ID',
      },
      sameAs: [contact.github, contact.linkedin, contact.instagram],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Junaidi A. Rahman',
      url: 'https://junaidi.web.id',
    },
  ],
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

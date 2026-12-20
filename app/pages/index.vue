<script setup lang="ts">
const { lang, t } = useLang()
const { contact, yearsOfExperience, experiences, projects, activities, books } = usePortfolio()

useHead({
  htmlAttrs: {
    lang,
  },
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
  <div>
    <LandingNavbar />

    <main>
      <LandingHero :years="yearsOfExperience" />
      <LandingJourney />
      <LandingExpertise :years="yearsOfExperience" />
      <LandingAiWorkflow />
      <LandingActivities :activities="activities" />
      <LandingExperiences :experiences="experiences" />
      <LandingProjects :projects="projects" />
      <LandingBookshelf :books="books" />
      <LandingCta :contact="contact" />
    </main>

    <LandingFooter :contact="contact" />
    <LandingFloatingCta :contact="contact" />
  </div>
</template>

<script setup lang="ts">
const { contact, yearsOfExperience, experiences, projects, activities, books } = usePortfolio()

useSeoMeta({
  title: 'Junaidi Abdul Rahman — Fullstack Developer & Engineering Leader',
  description: 'Portfolio of Junaidi Abdul Rahman – Laravel Expert, Fullstack Developer, and Engineering Leader based in Yogyakarta, Indonesia. Building scalable web systems and digital solutions.',
  ogTitle: 'Junaidi Abdul Rahman — Fullstack Developer & Engineering Leader',
  ogDescription: 'Building scalable web systems and digital solutions.',
  ogImage: '/img/og-image.jpeg',
  ogImageType: 'image/jpeg',
  ogType: 'website',
  ogUrl: 'https://junaidi.web.id',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Junaidi Abdul Rahman — Fullstack Developer & Engineering Leader',
  twitterDescription: 'Building scalable web systems and digital solutions.',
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

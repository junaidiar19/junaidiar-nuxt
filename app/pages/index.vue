<script setup lang="ts">
const { contact, yearsOfExperience, experiences, projects, activities, books } = usePortfolio()

useSeoMeta({
  title: 'Junaidi Abdul Rahman — Software Engineer, AI-Native Developer & Technical Leader',
  description: 'Portfolio of Junaidi Abdul Rahman — Software Engineer, AI-Native Developer, and Technical Leader based in Yogyakarta, Indonesia. Building reliable web systems and helping teams deliver better software.',
  ogTitle: 'Junaidi Abdul Rahman — Software Engineer, AI-Native Developer & Technical Leader',
  ogDescription: 'Building reliable web systems, improving development workflows with AI, and helping technical teams move with clarity and speed.',
  ogImage: '/img/og-image.jpeg',
  ogImageType: 'image/jpeg',
  ogType: 'website',
  ogUrl: 'https://junaidi.web.id',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Junaidi Abdul Rahman — Software Engineer, AI-Native Developer & Technical Leader',
  twitterDescription: 'Building reliable web systems, improving development workflows with AI, and helping technical teams move with clarity and speed.',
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

<script setup lang="ts">
const { contact, yearsOfExperience, experiences, projects, activities, books } = usePortfolio()

useSeoMeta({
  title: 'Junaidi Abdul Rahman — Fullstack Developer & Engineering Leader',
  description: 'Portfolio of Junaidi Abdul Rahman – Laravel Expert, Fullstack Developer, and Engineering Leader based in Yogyakarta, Indonesia. Building scalable web systems and digital solutions.',
  ogTitle: 'Junaidi Abdul Rahman — Fullstack Developer',
  ogDescription: 'Building scalable web systems and digital solutions.',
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

<script setup lang="ts">
const { t } = useLang()
const { experiences, activities, books, contact } = usePortfolio()

useSeoMeta({
  title: () => t.value.aboutPage.seoTitle,
  description: () => t.value.aboutPage.seoDescription,
  ogTitle: () => t.value.aboutPage.seoTitle,
  ogDescription: () => t.value.aboutPage.seoDescription,
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main>
    <!-- About Intro & Photo Showcase -->
    <section class="pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mb-16 text-outfit">
          <UiSectionBadge :label="t.aboutPage.badge" variant="red" class="mb-6" />
          <h1 class="text-4xl lg:text-6xl font-black text-brand-ink tracking-tight leading-tight mb-6">
            {{ t.aboutPage.title }}
          </h1>
          <p class="text-lg lg:text-xl text-brand-ink-muted leading-relaxed">
            {{ t.aboutPage.subtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <!-- Photo Grid -->
          <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <figure class="bg-white rounded-[32px] overflow-hidden border border-brand-ink/5 shadow-sm">
              <div class="aspect-[4/3] overflow-hidden">
                <NuxtImg
                  src="/img/junaidi-new.jpg"
                  alt="Junaidi Abdul Rahman"
                  class="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption class="px-6 py-4 text-xs font-semibold text-brand-ink-muted">
                {{ t.aboutPage.photoPrimaryCaption }}
              </figcaption>
            </figure>

            <figure class="bg-white rounded-[32px] overflow-hidden border border-brand-ink/5 shadow-sm">
              <div class="aspect-[4/3] overflow-hidden">
                <NuxtImg
                  src="/img/photo-profile-2.jpg"
                  alt="Junaidi Abdul Rahman speaking and collaborating"
                  loading="lazy"
                  class="w-full h-full object-cover"
                />
              </div>
              <figcaption class="px-6 py-4 text-xs font-semibold text-brand-ink-muted">
                {{ t.aboutPage.photoSecondaryCaption }}
              </figcaption>
            </figure>
          </div>

          <!-- Narrative Bio -->
          <div class="lg:col-span-7 bg-white rounded-[40px] p-8 lg:p-14 border border-brand-ink/5 shadow-sm text-outfit">
            <h2 class="text-3xl font-black text-brand-ink mb-8 tracking-tight">
              {{ t.aboutPage.storyHeading }}
            </h2>
            <div class="space-y-6 text-brand-ink-muted text-lg leading-relaxed">
              <p v-for="(paragraph, idx) in t.aboutPage.storyParagraphs" :key="idx">
                {{ paragraph }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <LandingJourney :show-read-more="false" />
    <LandingExperiences :experiences="experiences" />
    <LandingActivities :activities="activities" />
    <LandingBookshelf :books="books" />
    <LandingCta :contact="contact" />
  </main>
</template>

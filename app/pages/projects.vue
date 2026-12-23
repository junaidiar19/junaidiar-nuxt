<script setup lang="ts">
const { t } = useLang()
const { projects, contact } = usePortfolio()

const selectedTag = ref('ALL')

const tags = computed(() => {
  const uniqueTags = Array.from(new Set(projects.map(p => p.tag)))
  return ['ALL', ...uniqueTags]
})

const filteredProjects = computed(() => {
  if (selectedTag.value === 'ALL') return projects
  return projects.filter(p => p.tag === selectedTag.value)
})

useSeoMeta({
  title: () => t.value.projectsPage.seoTitle,
  description: () => t.value.projectsPage.seoDescription,
  ogTitle: () => t.value.projectsPage.seoTitle,
  ogDescription: () => t.value.projectsPage.seoDescription,
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main class="pt-32">
    <!-- Page Header + Filter -->
    <section class="pt-16 pb-8 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mb-12 text-outfit">
          <UiSectionBadge :label="t.projectsPage.badge" variant="red" class="mb-6" />
          <h1 class="text-4xl lg:text-6xl font-black text-[#1a202c] tracking-tight leading-tight mb-6">
            {{ t.projectsPage.title }}
          </h1>
          <p class="text-lg lg:text-xl text-gray-500 leading-relaxed">
            {{ t.projectsPage.subtitle }}
          </p>
        </div>

        <div class="flex flex-wrap gap-3">
          <button
            v-for="tag in tags"
            :key="tag"
            type="button"
            class="px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all"
            :class="selectedTag === tag ? 'bg-[#FF2D20] text-white shadow-md shadow-red-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-[#1a202c]'"
            @click="selectedTag = tag"
          >
            {{ tag === 'ALL' ? t.projectsPage.allFilter : tag }}
          </button>
        </div>
      </div>
    </section>

    <LandingProjects :projects="filteredProjects" :show-header="false" show-impact />
    <LandingCta :contact="contact" />
  </main>
</template>

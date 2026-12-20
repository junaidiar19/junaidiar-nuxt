<script setup lang="ts">
defineProps<{ years: number }>()
const { t } = useLang()

const standardPillars = computed(() => [
  {
    key: 'backend',
    data: t.value.expertise.backend,
    borderHover: 'hover:border-[#FF2D20]',
    shadowHover: 'hover:shadow-orange-100/30',
    iconBg: 'bg-red-50 text-[#FF2D20]',
    titleHover: 'group-hover:text-[#FF2D20]',
    iconClass: 'devicon-laravel-plain text-4xl',
  },
  {
    key: 'architecture',
    data: t.value.expertise.architecture,
    borderHover: 'hover:border-[#4F46E5]',
    shadowHover: 'hover:shadow-indigo-100/30',
    iconBg: 'bg-indigo-50 text-[#4F46E5]',
    titleHover: 'group-hover:text-[#4F46E5]',
    iconClass: 'fa-solid fa-sitemap text-3xl',
  },
  {
    key: 'frontend',
    data: t.value.expertise.frontend,
    borderHover: 'hover:border-[#10B981]',
    shadowHover: 'hover:shadow-emerald-100/30',
    iconBg: 'bg-emerald-50 text-[#10B981]',
    titleHover: 'group-hover:text-[#10B981]',
    iconClass: 'devicon-vuejs-plain text-4xl',
  },
  {
    key: 'leadership',
    data: t.value.expertise.leadership,
    borderHover: 'hover:border-[#F59E0B]',
    shadowHover: 'hover:shadow-amber-100/30',
    iconBg: 'bg-amber-50 text-[#F59E0B]',
    titleHover: 'group-hover:text-[#F59E0B]',
    iconClass: 'fa-solid fa-users-gear text-3xl',
  },
])
</script>

<template>
  <section id="expertise" class="py-32 bg-white relative">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col lg:flex-row gap-20">

        <!-- Left Header Section -->
        <div class="lg:w-1/3">
          <div class="sticky top-32">
            <UiSectionBadge :label="t.expertise.badge" variant="red" class="mb-6" />
            <h2 class="text-5xl lg:text-6xl font-black text-[#1a202c] mb-8 tracking-tight leading-tight">
              {{ t.expertise.title }}
            </h2>
            <p class="text-gray-500 text-lg leading-relaxed mb-12">
              {{ t.expertise.subtitle }}
            </p>

            <!-- Stats -->
            <div class="grid grid-cols-2 gap-6">
              <div class="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <p class="text-3xl font-black text-[#1a202c] mb-1">{{ years }}+</p>
                <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">{{ t.expertise.yearsLabel }}</p>
              </div>
              <div class="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <p class="text-3xl font-black text-[#1a202c] mb-1">30+</p>
                <p class="text-xs font-bold text-gray-400 uppercase tracking-widest">{{ t.expertise.projectsLabel }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Content: Pillars -->
        <div class="lg:w-2/3 space-y-8 text-outfit">
          <div
            v-for="pillar in standardPillars"
            :key="pillar.key"
            class="group p-8 lg:p-12 bg-white rounded-[48px] border-2 border-gray-50 transition-all duration-500 hover:shadow-2xl"
            :class="[pillar.borderHover, pillar.shadowHover]"
          >
            <div class="flex flex-col md:flex-row md:items-start gap-8">
              <div
                class="w-20 h-20 shrink-0 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500"
                :class="pillar.iconBg"
              >
                <i :class="pillar.iconClass"></i>
              </div>
              <div>
                <h3 class="text-3xl font-black text-[#1a202c] mb-4 tracking-tight transition-colors" :class="pillar.titleHover">
                  {{ pillar.data.title }}
                </h3>
                <p class="text-gray-600 text-lg leading-relaxed mb-8">
                  {{ pillar.data.description }}
                </p>
                <div class="flex flex-wrap gap-3">
                  <span
                    v-for="tag in pillar.data.tags"
                    :key="tag"
                    class="px-5 py-2 bg-gray-50 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Pillar 5: AI-Native Development -->
          <div class="group p-8 lg:p-12 bg-[#1a202c] rounded-[48px] border-2 border-transparent hover:border-[#FF2D20] transition-all duration-500 shadow-2xl shadow-gray-200/50">
            <div class="flex flex-col md:flex-row md:items-start gap-8">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/5 flex items-center justify-center text-[#FF2D20] group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <i class="fa-solid fa-microchip text-3xl"></i>
              </div>
              <div>
                <h3 class="text-3xl font-black text-white mb-4 tracking-tight group-hover:text-[#FF2D20] transition-colors">
                  {{ t.expertise.aiNative.title }}
                </h3>
                <p class="text-gray-400 text-lg leading-relaxed mb-8">
                  {{ t.expertise.aiNative.description }}
                </p>
                <a href="#ai-workflow" class="inline-flex items-center space-x-2 text-[#FF2D20] font-black uppercase tracking-[0.2em] text-[10px]">
                  <span>{{ t.expertise.aiNative.cta }}</span>
                  <i class="fa-solid fa-arrow-down animate-bounce ml-2"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

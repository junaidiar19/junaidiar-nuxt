<script setup lang="ts">
const { t } = useLang()

const benefitCards = computed(() => [
  { key: 'productivity', icon: 'fa-solid fa-bolt-lightning', ...t.value.aiWorkflow.cards.productivity },
  { key: 'cleanCode', icon: 'fa-solid fa-wand-magic-sparkles', ...t.value.aiWorkflow.cards.cleanCode },
  { key: 'fastLearner', icon: 'fa-solid fa-graduation-cap', ...t.value.aiWorkflow.cards.fastLearner },
])

const truthPillars = computed(() => [
  { num: '01', ...t.value.aiWorkflow.pillars.security },
  { num: '02', ...t.value.aiWorkflow.pillars.bestPractice },
  { num: '03', ...t.value.aiWorkflow.pillars.optimization },
])
</script>

<template>
  <section id="ai-workflow" class="py-32 bg-[#1a202c] relative overflow-hidden text-white">
    <!-- AI Background Glows -->
    <div class="absolute top-1/4 -left-20 w-96 h-96 bg-[#FF2D20]/10 rounded-full blur-[120px]"></div>
    <div class="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"></div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        <!-- Left: Impact -->
        <div class="text-outfit">
          <div class="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8">
            <span class="w-2 h-2 rounded-full bg-[#FF2D20] animate-pulse"></span>
            <span class="text-xs font-bold tracking-widest uppercase text-gray-400">{{ t.aiWorkflow.badge }}</span>
          </div>

          <h2 class="text-4xl lg:text-6xl font-black mb-8 leading-tight">
            <span>{{ t.aiWorkflow.titlePrefix }}</span>
            <span class="text-[#FF2D20]">{{ t.aiWorkflow.titleHighlight }}</span>
            <span>{{ t.aiWorkflow.titleSuffix }}</span>
          </h2>

          <p class="text-lg text-gray-400 leading-relaxed max-w-xl mb-12">
            {{ t.aiWorkflow.subtitle }}
          </p>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="card in benefitCards" :key="card.key" class="bg-white/5 p-6 rounded-2xl border border-white/5">
              <i :class="card.icon" class="text-[#FF2D20] text-xl mb-4"></i>
              <h4 class="font-bold text-sm mb-2">{{ card.title }}</h4>
              <p class="text-xs text-gray-500">{{ card.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Right: The 3 Pillars of Truth -->
        <div class="bg-white/[0.02] border border-white/10 p-10 lg:p-16 rounded-[40px] backdrop-blur-xl relative group">
          <div class="absolute -top-6 left-10 py-2 px-6 bg-[#FF2D20] text-white text-xs font-bold rounded-xl shadow-xl">
            {{ t.aiWorkflow.principlesBadge }}
          </div>

          <p class="text-gray-400 mb-10 text-sm italic border-l-2 border-[#FF2D20] pl-6">
            {{ t.aiWorkflow.principlesQuote }}
          </p>

          <div class="space-y-8">
            <div v-for="pillar in truthPillars" :key="pillar.num" class="flex items-start space-x-6">
              <div class="w-12 h-12 shrink-0 bg-white/5 rounded-xl flex items-center justify-center text-[#FF2D20]">
                <span class="font-black">{{ pillar.num }}</span>
              </div>
              <div>
                <h4 class="text-xl font-bold mb-2 tracking-tight">{{ pillar.title }}</h4>
                <p class="text-sm text-gray-500 leading-relaxed">{{ pillar.desc }}</p>
              </div>
            </div>
          </div>

          <div class="mt-12 pt-10 border-t border-white/5 flex items-center space-x-4">
            <div class="flex -space-x-2">
              <div class="w-10 h-10 rounded-full border-2 border-[#1a202c] bg-gray-700 overflow-hidden">
                <NuxtImg src="/img/photo-profile.png" loading="lazy" class="w-full h-full object-cover" alt="Profile" />
              </div>
            </div>
            <p class="text-xs text-gray-400 font-medium">
              {{ t.aiWorkflow.footerNote }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

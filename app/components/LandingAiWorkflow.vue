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
  <section id="ai-workflow" class="py-28 bg-brand-primary relative overflow-hidden text-white">
    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        <!-- Left: Impact -->
        <div class="text-outfit">
          <div class="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-8">
            <span class="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
            <span class="text-xs font-bold tracking-widest uppercase text-white/80">{{ t.aiWorkflow.badge }}</span>
          </div>

          <h2 class="text-4xl lg:text-6xl font-black mb-6 leading-tight">
            <span>{{ t.aiWorkflow.titlePrefix }}</span>
            <span class="editorial-highlight">{{ t.aiWorkflow.titleHighlight }}</span>
            <span>{{ t.aiWorkflow.titleSuffix }}</span>
          </h2>

          <p class="text-lg text-white/80 leading-relaxed max-w-xl mb-10">
            {{ t.aiWorkflow.subtitle }}
          </p>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div v-for="card in benefitCards" :key="card.key" class="bg-white/[0.06] p-5 rounded-2xl border border-white/10">
              <i :class="card.icon" class="text-brand-accent text-xl mb-3"></i>
              <h4 class="font-bold text-sm mb-1.5">{{ card.title }}</h4>
              <p class="text-xs text-white/65">{{ card.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Right: The 3 Pillars of Truth -->
        <div class="bg-white/[0.05] border border-white/10 p-8 lg:p-12 rounded-[36px] backdrop-blur-xl relative">
          <div class="inline-block py-1.5 px-5 bg-brand-accent text-brand-ink text-xs font-black rounded-full uppercase tracking-wider mb-6">
            {{ t.aiWorkflow.principlesBadge }}
          </div>

          <p class="text-white/80 mb-8 text-sm italic border-l-2 border-brand-accent pl-5">
            {{ t.aiWorkflow.principlesQuote }}
          </p>

          <div class="space-y-6">
            <div v-for="pillar in truthPillars" :key="pillar.num" class="flex items-start space-x-5">
              <div class="w-11 h-11 shrink-0 bg-white/10 rounded-xl flex items-center justify-center text-brand-accent">
                <span class="font-black text-sm">{{ pillar.num }}</span>
              </div>
              <div>
                <h4 class="text-lg font-bold mb-1 tracking-tight">{{ pillar.title }}</h4>
                <p class="text-sm text-white/70 leading-relaxed">{{ pillar.desc }}</p>
              </div>
            </div>
          </div>

          <div class="mt-10 pt-8 border-t border-white/10 flex items-center space-x-4">
            <div class="w-10 h-10 rounded-full border-2 border-brand-accent overflow-hidden shrink-0">
              <NuxtImg src="/img/junaidi-new.jpg" loading="lazy" class="w-full h-full object-cover" alt="Profile" />
            </div>
            <p class="text-xs text-white/75 font-medium">
              {{ t.aiWorkflow.footerNote }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

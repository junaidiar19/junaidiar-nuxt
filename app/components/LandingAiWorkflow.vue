<script setup lang="ts">
const { t } = useLang()

const benefitCards = computed(() => [
  { key: 'productivity', icon: 'fa-solid fa-bolt-lightning', ...t.value.aiWorkflow.cards.productivity },
  { key: 'cleanCode', icon: 'fa-solid fa-wand-magic-sparkles', ...t.value.aiWorkflow.cards.cleanCode },
  { key: 'fastLearner', icon: 'fa-solid fa-compass', ...t.value.aiWorkflow.cards.fastLearner },
])

const truthPillars = computed(() => [
  { num: '01', ...t.value.aiWorkflow.pillars.security },
  { num: '02', ...t.value.aiWorkflow.pillars.bestPractice },
  { num: '03', ...t.value.aiWorkflow.pillars.optimization },
])
</script>

<template>
  <section id="ai-workflow" class="py-24 lg:py-28 bg-brand-primary relative overflow-hidden text-white">
    <!-- Tech & AI Ornaments: Blueprint Dot-Grid, Ambient Glow, AI Watermark & Monospace Tag -->
    <div
      class="absolute inset-0 opacity-[0.07] pointer-events-none"
      style="background-image: radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1px); background-size: 26px 26px;"
    ></div>
    <div class="absolute -left-24 top-1/4 w-80 h-80 rounded-full bg-brand-accent/15 blur-3xl pointer-events-none"></div>
    <div class="hidden lg:flex items-center justify-center absolute -right-12 -bottom-12 text-brand-accent/[0.06] pointer-events-none select-none">
      <i class="fa-solid fa-microchip text-[22rem] -rotate-12"></i>
    </div>
    <div class="hidden lg:flex items-center space-x-2 absolute top-10 right-12 font-mono text-xs text-brand-accent/45 select-none pointer-events-none">
      <i class="fa-solid fa-sparkles text-[10px]"></i>
      <span>&lt;ai_workflow /&gt;</span>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <!-- Left: Impact -->
        <div class="lg:col-span-6 text-outfit">
          <div class="inline-flex items-center space-x-2.5 bg-white/10 px-4 py-2 rounded-full mb-7">
            <i class="fa-solid fa-wand-magic-sparkles text-brand-accent text-xs"></i>
            <span class="text-xs font-bold tracking-widest uppercase text-white/90">{{ t.aiWorkflow.badge }}</span>
          </div>

          <h2 class="text-4xl lg:text-5xl font-black mb-6 leading-[1.12] tracking-tight">
            <span>{{ t.aiWorkflow.titlePrefix }}</span>
            <span class="editorial-highlight">{{ t.aiWorkflow.titleHighlight }}</span>
            <span>{{ t.aiWorkflow.titleSuffix }}</span>
          </h2>

          <p class="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mb-10">
            {{ t.aiWorkflow.subtitle }}
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div v-for="card in benefitCards" :key="card.key" class="bg-white/[0.07] p-5 rounded-3xl">
              <i :class="card.icon" class="text-brand-accent text-lg mb-3 block"></i>
              <h4 class="font-bold text-sm mb-1.5 text-white">{{ card.title }}</h4>
              <p class="text-xs text-white/70 leading-relaxed">{{ card.desc }}</p>
            </div>
          </div>

          <div class="flex items-center space-x-3.5 bg-white/[0.06] px-4 py-3 rounded-2xl max-w-xl">
            <div class="w-9 h-9 rounded-full overflow-hidden shrink-0">
              <NuxtImg src="/img/junaidi-new.jpg" loading="lazy" class="w-full h-full object-cover" alt="Profile" />
            </div>
            <p class="text-xs text-white/85 font-medium">
              {{ t.aiWorkflow.footerNote }}
            </p>
          </div>
        </div>

        <!-- Right: Borderless Verification Card -->
        <div class="lg:col-span-6 bg-white/[0.07] p-8 sm:p-10 lg:p-12 rounded-[36px] backdrop-blur-xl relative">
          <!-- Floating AI Medallion -->
          <div class="hidden sm:flex absolute -top-5 -right-5 w-14 h-14 rounded-2xl bg-brand-accent text-brand-ink items-center justify-center shadow-xl rotate-6">
            <i class="fa-solid fa-robot text-xl"></i>
          </div>

          <!-- Compact AI Loop Visual -->
          <div class="inline-flex items-center space-x-2.5 bg-white/[0.06] px-4 py-2 rounded-full text-[11px] font-mono text-white/80 mb-6">
            <i class="fa-solid fa-wand-magic-sparkles text-brand-accent"></i>
            <span>AI Draft</span>
            <i class="fa-solid fa-arrow-right text-[9px] text-white/40"></i>
            <i class="fa-solid fa-code text-brand-accent"></i>
            <span>QC</span>
            <i class="fa-solid fa-arrow-right text-[9px] text-white/40"></i>
            <i class="fa-solid fa-shield-check text-brand-accent"></i>
            <span>Ship</span>
          </div>

          <div class="flex items-center justify-between gap-4 mb-5">
            <span class="inline-block py-1.5 px-4 bg-brand-accent text-brand-ink text-xs font-black rounded-full uppercase tracking-wider">
              {{ t.aiWorkflow.principlesBadge }}
            </span>
            <span class="font-mono text-[11px] text-brand-accent/80 hidden sm:inline">
              verify.beforeMerge()
            </span>
          </div>

          <p class="font-editorial italic text-2xl text-white/90 mb-8 leading-snug">
            &ldquo;{{ t.aiWorkflow.principlesQuote }}&rdquo;
          </p>

          <div class="space-y-4">
            <div v-for="pillar in truthPillars" :key="pillar.num" class="flex items-start space-x-4 p-4 rounded-2xl bg-white/[0.05]">
              <div class="w-10 h-10 shrink-0 bg-brand-accent/20 rounded-xl flex items-center justify-center text-brand-accent">
                <span class="font-mono font-black text-xs">{{ pillar.num }}</span>
              </div>
              <div>
                <h4 class="text-base font-bold mb-1 text-white">{{ pillar.title }}</h4>
                <p class="text-xs sm:text-sm text-white/70 leading-relaxed">{{ pillar.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

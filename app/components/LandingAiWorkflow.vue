<script setup lang="ts">
const { t } = useLang()

const benefitChips = computed(() => [
  { key: 'productivity', icon: 'fa-solid fa-bolt-lightning', ...t.value.aiWorkflow.cards.productivity },
  { key: 'cleanCode', icon: 'fa-solid fa-wand-magic-sparkles', ...t.value.aiWorkflow.cards.cleanCode },
  { key: 'fastLearner', icon: 'fa-solid fa-compass', ...t.value.aiWorkflow.cards.fastLearner },
])

const truthPillars = computed(() => [
  {
    num: '01',
    icon: 'fa-solid fa-shield-halved',
    cardClass: 'bg-brand-surface text-brand-ink -rotate-1 hover:rotate-0',
    iconWrap: 'bg-brand-primary text-brand-accent',
    descClass: 'text-brand-ink-muted',
    ...t.value.aiWorkflow.pillars.security,
  },
  {
    num: '02',
    icon: 'fa-solid fa-code',
    cardClass: 'bg-white text-brand-ink rotate-1 sm:ml-8 hover:rotate-0',
    iconWrap: 'bg-brand-accent text-brand-ink',
    descClass: 'text-brand-ink-muted',
    ...t.value.aiWorkflow.pillars.bestPractice,
  },
  {
    num: '03',
    icon: 'fa-solid fa-gauge-high',
    cardClass: 'bg-brand-accent text-brand-ink -rotate-1 hover:rotate-0',
    iconWrap: 'bg-brand-primary text-white',
    descClass: 'text-brand-ink/80',
    ...t.value.aiWorkflow.pillars.optimization,
  },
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

    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <!-- Left: Casual Editorial Copy & Compact Chips -->
        <div class="lg:col-span-6 text-outfit">
          <div class="inline-flex items-center space-x-2.5 bg-white/10 px-4 py-2 rounded-full mb-6">
            <i class="fa-solid fa-wand-magic-sparkles text-brand-accent text-xs"></i>
            <span class="text-xs font-bold tracking-widest uppercase text-white/90">{{ t.aiWorkflow.badge }}</span>
          </div>

          <h2 class="text-4xl lg:text-5xl font-black mb-5 leading-[1.12] tracking-tight">
            <span>{{ t.aiWorkflow.titlePrefix }}</span>
            <span class="editorial-highlight">{{ t.aiWorkflow.titleHighlight }}</span>
            <span>{{ t.aiWorkflow.titleSuffix }}</span>
          </h2>

          <p class="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mb-7">
            {{ t.aiWorkflow.subtitle }}
          </p>

          <!-- Compact Benefit Chips (No Stiff Square Boxes) -->
          <div class="flex flex-wrap gap-2.5 mb-8">
            <div
              v-for="chip in benefitChips"
              :key="chip.key"
              class="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 text-xs font-bold text-white"
            >
              <i :class="chip.icon" class="text-brand-accent text-[11px]"></i>
              <span>{{ chip.title }}</span>
            </div>
          </div>

          <!-- Editorial Quote + Profile Note -->
          <div class="space-y-4">
            <p class="font-editorial italic text-xl sm:text-2xl text-brand-accent leading-snug max-w-lg">
              &ldquo;{{ t.aiWorkflow.principlesQuote }}&rdquo;
            </p>

            <div class="inline-flex items-center space-x-3 bg-white/[0.07] pl-2 pr-4 py-2 rounded-full">
              <div class="w-8 h-8 rounded-full overflow-hidden shrink-0">
                <NuxtImg src="/img/junaidi-new.jpg" loading="lazy" class="w-full h-full object-cover" alt="Profile" />
              </div>
              <p class="text-xs text-white/85 font-medium">
                {{ t.aiWorkflow.footerNote }}
              </p>
            </div>
          </div>
        </div>

        <!-- Right: Playful Staggered QC & Testing Stack (No Giant Enclosing Box) -->
        <div class="lg:col-span-6 relative">
          <!-- Top Mini Pipeline + Floating Robot Medallion -->
          <div class="flex items-center justify-between mb-5 px-1">
            <div class="inline-flex items-center space-x-2.5 bg-white/10 px-4 py-2 rounded-full text-[11px] font-mono text-white/90">
              <i class="fa-solid fa-wand-magic-sparkles text-brand-accent"></i>
              <span>AI Draft</span>
              <i class="fa-solid fa-arrow-right text-[9px] text-white/45"></i>
              <i class="fa-solid fa-code text-brand-accent"></i>
              <span>QC</span>
              <i class="fa-solid fa-arrow-right text-[9px] text-white/45"></i>
              <i class="fa-solid fa-shield-check text-brand-accent"></i>
              <span>Ship</span>
            </div>

            <div class="w-11 h-11 rounded-2xl bg-brand-accent text-brand-ink flex items-center justify-center shadow-lg rotate-6">
              <i class="fa-solid fa-robot text-lg"></i>
            </div>
          </div>

          <!-- 3 Staggered Colorful Cards -->
          <div class="space-y-4">
            <div
              v-for="pillar in truthPillars"
              :key="pillar.num"
              class="rounded-3xl p-5 sm:p-6 shadow-xl transition-transform duration-300 flex items-center space-x-4"
              :class="pillar.cardClass"
            >
              <div class="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center" :class="pillar.iconWrap">
                <i :class="pillar.icon" class="text-lg"></i>
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2 mb-0.5">
                  <h3 class="text-base sm:text-lg font-black tracking-tight">{{ pillar.title }}</h3>
                  <span class="font-mono text-xs font-black opacity-40">{{ pillar.num }}</span>
                </div>
                <p class="text-xs sm:text-sm leading-snug" :class="pillar.descClass">
                  {{ pillar.desc }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { analyzeText } from '~/utils/generalTools'

const { t } = useLang()

const text = ref(
  'Good software is built for clarity and real-world impact. Write concisely, keep your structure clean, and make every paragraph easy to scan.',
)
const copied = ref(false)

const stats = computed(() => analyzeText(text.value))

const loadSample = () => {
  text.value =
    'Building systems that scale requires discipline, clear communication, and continuous learning.\n\nStart with the simplest architecture that solves the problem cleanly, measure real bottlenecks, and iterate with confidence.'
}

const copyText = async () => {
  if (!text.value || !import.meta.client) return
  await navigator.clipboard.writeText(text.value)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
    <!-- Left Editor -->
    <div class="lg:col-span-7 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <label class="font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted">
          {{ t.toolsPage.wordCounter.inputLabel }}
        </label>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="px-3.5 py-1 rounded-full bg-brand-surface hover:bg-brand-accent/45 text-xs font-bold text-brand-ink-muted hover:text-brand-ink transition-colors cursor-pointer"
            @click="loadSample"
          >
            {{ t.toolsPage.sampleBtn }}
          </button>
          <button
            v-if="text"
            type="button"
            class="px-3.5 py-1 rounded-full bg-brand-surface hover:bg-brand-primary/10 text-xs font-bold text-brand-ink-muted hover:text-brand-ink transition-colors cursor-pointer"
            @click="copyText"
          >
            {{ copied ? t.toolsPage.copied : t.toolsPage.copyBtn }}
          </button>
          <button
            v-if="text"
            type="button"
            class="px-3.5 py-1 rounded-full bg-brand-surface hover:bg-red-50 text-xs font-bold text-brand-ink-muted hover:text-red-600 transition-colors cursor-pointer"
            @click="text = ''"
          >
            {{ t.toolsPage.clearBtn }}
          </button>
        </div>
      </div>

      <textarea
        v-model="text"
        rows="10"
        :placeholder="t.toolsPage.wordCounter.placeholder"
        class="w-full p-5 rounded-[24px] bg-brand-surface text-brand-ink text-sm sm:text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand-primary/30 resize-y"
      ></textarea>
    </div>

    <!-- Right Live Stats -->
    <div class="lg:col-span-5 space-y-4">
      <!-- Time Highlights -->
      <div class="bg-brand-primary text-white rounded-[24px] p-5 grid grid-cols-2 gap-4">
        <div>
          <div class="font-mono text-[10px] uppercase tracking-widest text-brand-accent mb-1">
            {{ t.toolsPage.wordCounter.readingTime }}
          </div>
          <div class="text-2xl sm:text-3xl font-black font-mono">
            {{ stats.readingMinutes }} <span class="text-sm font-bold text-white/75">{{ t.toolsPage.wordCounter.minuteUnit }}</span>
          </div>
        </div>
        <div>
          <div class="font-mono text-[10px] uppercase tracking-widest text-brand-accent mb-1">
            {{ t.toolsPage.wordCounter.speakingTime }}
          </div>
          <div class="text-2xl sm:text-3xl font-black font-mono">
            {{ stats.speakingMinutes }} <span class="text-sm font-bold text-white/75">{{ t.toolsPage.wordCounter.minuteUnit }}</span>
          </div>
        </div>
      </div>

      <!-- Counter Grid -->
      <div class="grid grid-cols-2 gap-3">
        <div class="bg-brand-surface rounded-2xl p-4">
          <div class="text-2xl sm:text-3xl font-black font-mono text-brand-primary">
            {{ stats.words }}
          </div>
          <div class="text-xs font-bold text-brand-ink-muted mt-0.5">
            {{ t.toolsPage.wordCounter.words }}
          </div>
        </div>

        <div class="bg-brand-surface rounded-2xl p-4">
          <div class="text-2xl sm:text-3xl font-black font-mono text-brand-ink">
            {{ stats.characters }}
          </div>
          <div class="text-xs font-bold text-brand-ink-muted mt-0.5">
            {{ t.toolsPage.wordCounter.characters }}
          </div>
        </div>

        <div class="bg-brand-surface rounded-2xl p-4">
          <div class="text-2xl sm:text-3xl font-black font-mono text-brand-ink">
            {{ stats.charactersNoSpaces }}
          </div>
          <div class="text-xs font-bold text-brand-ink-muted mt-0.5">
            {{ t.toolsPage.wordCounter.noSpaces }}
          </div>
        </div>

        <div class="bg-brand-surface rounded-2xl p-4">
          <div class="text-2xl sm:text-3xl font-black font-mono text-brand-ink">
            {{ stats.sentences }} / {{ stats.paragraphs }}
          </div>
          <div class="text-xs font-bold text-brand-ink-muted mt-0.5">
            {{ t.toolsPage.wordCounter.sentences }} / {{ t.toolsPage.wordCounter.paragraphs }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

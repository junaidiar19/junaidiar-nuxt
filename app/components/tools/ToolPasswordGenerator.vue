<script setup lang="ts">
import { generatePassword, getPasswordStrength } from '~/utils/generalTools'

const { t } = useLang()

const length = ref(16)
const uppercase = ref(true)
const lowercase = ref(true)
const numbers = ref(true)
const symbols = ref(true)
const password = ref('')
const copied = ref(false)
const spinning = ref(false)

const regenerate = () => {
  password.value = generatePassword({
    length: length.value,
    uppercase: uppercase.value,
    lowercase: lowercase.value,
    numbers: numbers.value,
    symbols: symbols.value,
  })
  spinning.value = true
  setTimeout(() => {
    spinning.value = false
  }, 300)
}

onMounted(regenerate)

watch([length, uppercase, lowercase, numbers, symbols], () => {
  if (!uppercase.value && !lowercase.value && !numbers.value && !symbols.value) {
    lowercase.value = true
  }
  regenerate()
})

const strength = computed(() => getPasswordStrength(password.value))

const strengthColors: Record<number, string> = {
  1: 'bg-red-500',
  2: 'bg-amber-500',
  3: 'bg-emerald-500',
  4: 'bg-brand-primary',
}

const copyPassword = async () => {
  if (!password.value || !import.meta.client) return
  await navigator.clipboard.writeText(password.value)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}
</script>

<template>
  <div class="space-y-6 max-w-3xl mx-auto">
    <!-- Generated Password Display -->
    <div class="bg-brand-primary text-white rounded-[28px] p-6 sm:p-8 space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <span class="font-mono text-[10px] font-black uppercase tracking-widest text-brand-accent">
          {{ t.toolsPage.password.strengthLabel }}: {{ t.toolsPage.password.strengths[strength.label] }}
        </span>

        <!-- Strength Bars -->
        <div class="flex items-center space-x-1.5">
          <span
            v-for="bar in 4"
            :key="bar"
            class="h-1.5 w-7 rounded-full transition-colors"
            :class="bar <= strength.score ? strengthColors[strength.score] : 'bg-white/15'"
          ></span>
        </div>
      </div>

      <div class="bg-black/20 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
        <div class="font-mono text-lg sm:text-2xl font-bold text-white break-all tracking-wide select-all">
          {{ password || '••••••••••••••••' }}
        </div>

        <button
          type="button"
          :aria-label="t.toolsPage.password.regenerateBtn"
          class="w-10 h-10 shrink-0 rounded-full bg-white/12 hover:bg-brand-accent text-white hover:text-brand-ink flex items-center justify-center transition-colors cursor-pointer"
          @click="regenerate"
        >
          <i
            class="fa-solid fa-arrows-rotate text-sm transition-transform duration-300"
            :class="spinning ? 'rotate-180' : ''"
          ></i>
        </button>
      </div>

      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          class="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-brand-accent hover:bg-white text-brand-ink text-xs font-black transition-colors cursor-pointer"
          @click="copyPassword"
        >
          <i class="fa-regular fa-copy text-[11px]"></i>
          <span>{{ copied ? t.toolsPage.copied : t.toolsPage.copyBtn }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/12 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
          @click="regenerate"
        >
          <i class="fa-solid fa-shuffle text-[11px]"></i>
          <span>{{ t.toolsPage.password.regenerateBtn }}</span>
        </button>
      </div>
    </div>

    <!-- Interactive Controls -->
    <div class="bg-brand-surface rounded-[24px] p-6 space-y-6">
      <!-- Length Slider -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <label class="font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted">
            {{ t.toolsPage.password.lengthLabel }}
          </label>
          <span class="px-3 py-1 rounded-full bg-white font-mono text-sm font-black text-brand-primary shadow-xs">
            {{ length }}
          </span>
        </div>
        <input
          v-model.number="length"
          type="range"
          min="8"
          max="64"
          class="w-full accent-brand-primary cursor-pointer"
        >
      </div>

      <!-- Character Toggles -->
      <div>
        <label class="block font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted mb-3">
          {{ t.toolsPage.password.optionsLabel }}
        </label>
        <div class="flex flex-wrap gap-2.5">
          <button
            type="button"
            class="px-4 py-2 rounded-full font-mono text-xs font-bold transition-all cursor-pointer"
            :class="uppercase ? 'bg-brand-primary text-white shadow-xs' : 'bg-white text-brand-ink-muted'"
            @click="uppercase = !uppercase"
          >
            {{ t.toolsPage.password.uppercase }}
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-full font-mono text-xs font-bold transition-all cursor-pointer"
            :class="lowercase ? 'bg-brand-primary text-white shadow-xs' : 'bg-white text-brand-ink-muted'"
            @click="lowercase = !lowercase"
          >
            {{ t.toolsPage.password.lowercase }}
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-full font-mono text-xs font-bold transition-all cursor-pointer"
            :class="numbers ? 'bg-brand-primary text-white shadow-xs' : 'bg-white text-brand-ink-muted'"
            @click="numbers = !numbers"
          >
            {{ t.toolsPage.password.numbers }}
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-full font-mono text-xs font-bold transition-all cursor-pointer"
            :class="symbols ? 'bg-brand-primary text-white shadow-xs' : 'bg-white text-brand-ink-muted'"
            @click="symbols = !symbols"
          >
            {{ t.toolsPage.password.symbols }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

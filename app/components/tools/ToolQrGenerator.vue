<script setup lang="ts">
import QRCode from 'qrcode'

const props = defineProps<{
  initialValue?: string
}>()

const { t } = useLang()

const qrText = ref(props.initialValue || 'https://junaidiar.com')
const selectedTheme = ref<'forest' | 'ink' | 'cream'>('forest')
const qrDataUrl = ref('')
const qrSvg = ref('')
const copiedSvg = ref(false)

const themes = {
  forest: { dark: '#11392D', light: '#FFFFFF', label: 'Deep Forest' },
  ink: { dark: '#161B18', light: '#FFFFFF', label: 'Ink Classic' },
  cream: { dark: '#11392D', light: '#FAF6EE', label: 'Warm Cream' },
}

const presets = [
  { label: 'Website', value: 'https://junaidiar.com' },
  { label: 'Instagram', value: 'https://instagram.com/junaidiar19' },
  { label: 'Wi-Fi', value: 'WIFI:T:WPA;S:GuestWiFi;P:password123;;' },
]

watch(
  () => props.initialValue,
  (val) => {
    if (val) qrText.value = val
  },
)

const renderQr = async () => {
  if (!import.meta.client) return
  const text = qrText.value.trim()
  if (!text) {
    qrDataUrl.value = ''
    qrSvg.value = ''
    return
  }

  const palette = themes[selectedTheme.value]
  try {
    qrDataUrl.value = await QRCode.toDataURL(text, {
      width: 512,
      margin: 2,
      color: { dark: palette.dark, light: palette.light },
    })
    qrSvg.value = await QRCode.toString(text, {
      type: 'svg',
      margin: 2,
      color: { dark: palette.dark, light: palette.light },
    })
  } catch {
    qrDataUrl.value = ''
    qrSvg.value = ''
  }
}

watch([qrText, selectedTheme], renderQr, { immediate: true })

const downloadPng = () => {
  if (!qrDataUrl.value) return
  const a = document.createElement('a')
  a.href = qrDataUrl.value
  a.download = 'qrcode.png'
  a.click()
}

const downloadSvg = () => {
  if (!qrSvg.value) return
  const blob = new Blob([qrSvg.value], { type: 'image/svg+xml' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'qrcode.svg'
  a.click()
  URL.revokeObjectURL(url)
}

const copySvg = async () => {
  if (!qrSvg.value || !import.meta.client) return
  await navigator.clipboard.writeText(qrSvg.value)
  copiedSvg.value = true
  setTimeout(() => {
    copiedSvg.value = false
  }, 1500)
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
    <!-- Left Controls -->
    <div class="lg:col-span-7 space-y-6">
      <div>
        <div class="flex items-center justify-between mb-2">
          <label class="font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted">
            {{ t.toolsPage.qr.inputLabel }}
          </label>
          <button
            v-if="qrText"
            type="button"
            class="text-xs font-bold text-brand-ink-muted hover:text-brand-primary transition-colors cursor-pointer"
            @click="qrText = ''"
          >
            {{ t.toolsPage.clearBtn }}
          </button>
        </div>

        <textarea
          v-model="qrText"
          rows="3"
          :placeholder="t.toolsPage.qr.placeholder"
          class="w-full p-4 rounded-2xl bg-brand-surface text-brand-ink text-sm sm:text-base font-medium focus:outline-none focus:ring-2 focus:ring-brand-primary/30 resize-none"
        ></textarea>

        <!-- Quick Presets -->
        <div class="flex flex-wrap gap-2 mt-3">
          <button
            v-for="preset in presets"
            :key="preset.label"
            type="button"
            class="px-3.5 py-1.5 rounded-full bg-brand-surface hover:bg-brand-accent/45 text-brand-ink-muted hover:text-brand-ink text-xs font-bold transition-colors cursor-pointer"
            @click="qrText = preset.value"
          >
            {{ preset.label }}
          </button>
        </div>
      </div>

      <!-- Color Themes -->
      <div>
        <label class="block font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted mb-2.5">
          {{ t.toolsPage.qr.styleLabel }}
        </label>
        <div class="flex flex-wrap gap-2.5">
          <button
            v-for="(theme, key) in themes"
            :key="key"
            type="button"
            class="inline-flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer"
            :class="selectedTheme === key ? 'bg-brand-primary text-white shadow-sm' : 'bg-brand-surface text-brand-ink-muted hover:text-brand-ink'"
            @click="selectedTheme = key"
          >
            <span
              class="w-3.5 h-3.5 rounded-full border border-black/10"
              :style="{ backgroundColor: theme.dark }"
            ></span>
            <span>{{ theme.label }}</span>
          </button>
        </div>
      </div>

      <!-- Download Actions -->
      <div class="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          :disabled="!qrDataUrl"
          class="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-brand-primary hover:bg-brand-ink text-white text-xs font-black tracking-wide transition-colors disabled:opacity-40 cursor-pointer"
          @click="downloadPng"
        >
          <i class="fa-solid fa-download text-[11px]"></i>
          <span>{{ t.toolsPage.qr.downloadPng }}</span>
        </button>

        <button
          type="button"
          :disabled="!qrSvg"
          class="inline-flex items-center space-x-2.5 px-5 py-3 rounded-full bg-brand-accent hover:bg-brand-primary text-brand-ink hover:text-white text-xs font-black tracking-wide transition-colors disabled:opacity-40 cursor-pointer"
          @click="downloadSvg"
        >
          <i class="fa-solid fa-file-code text-[11px]"></i>
          <span>{{ t.toolsPage.qr.downloadSvg }}</span>
        </button>

        <button
          type="button"
          :disabled="!qrSvg"
          class="inline-flex items-center space-x-2 px-5 py-3 rounded-full bg-brand-surface hover:bg-brand-primary/10 text-brand-ink text-xs font-bold transition-colors disabled:opacity-40 cursor-pointer"
          @click="copySvg"
        >
          <i class="fa-regular fa-copy text-[11px]"></i>
          <span>{{ copiedSvg ? t.toolsPage.copied : 'Copy SVG' }}</span>
        </button>
      </div>
    </div>

    <!-- Right Live Preview -->
    <div class="lg:col-span-5 flex justify-center">
      <div class="w-full max-w-[290px] bg-brand-surface rounded-[28px] p-6 flex flex-col items-center justify-center relative">
        <div
          v-if="qrDataUrl"
          class="w-full aspect-square rounded-2xl overflow-hidden shadow-sm bg-white p-2 flex items-center justify-center"
        >
          <img :src="qrDataUrl" alt="Generated QR Code" class="w-full h-full object-contain rounded-xl">
        </div>
        <div
          v-else
          class="w-full aspect-square rounded-2xl bg-white/70 flex flex-col items-center justify-center text-center p-6 text-brand-ink-muted"
        >
          <i class="fa-solid fa-qrcode text-4xl text-brand-primary/20 mb-3"></i>
          <p class="text-xs font-medium">{{ t.toolsPage.qr.emptyHint }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

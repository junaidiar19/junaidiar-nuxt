<script setup lang="ts">
import { formatBytes } from '~/utils/generalTools'

const { t } = useLang()

const fileInput = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)
const originalFile = ref<File | null>(null)
const originalPreview = ref('')
const compressedUrl = ref('')
const compressedSize = ref(0)
const dimensions = ref({ width: 0, height: 0, outWidth: 0, outHeight: 0 })

const quality = ref(80)
const format = ref<'image/webp' | 'image/jpeg' | 'image/png'>('image/webp')
const maxWidth = ref<number>(1280)

const widthOptions = [
  { label: 'Original', value: 0 },
  { label: '1920px', value: 1920 },
  { label: '1280px', value: 1280 },
  { label: '800px', value: 800 },
]

const formatOptions: { label: string; value: 'image/webp' | 'image/jpeg' | 'image/png'; ext: string }[] = [
  { label: 'WebP', value: 'image/webp', ext: 'webp' },
  { label: 'JPEG', value: 'image/jpeg', ext: 'jpg' },
  { label: 'PNG', value: 'image/png', ext: 'png' },
]

const savedPercent = computed(() => {
  if (!originalFile.value || !compressedSize.value) return 0
  const diff = originalFile.value.size - compressedSize.value
  return Math.round((diff / originalFile.value.size) * 100)
})

const compressImage = async () => {
  if (!import.meta.client || !originalFile.value || !originalPreview.value) return

  const img = new Image()
  img.src = originalPreview.value
  await new Promise((resolve) => {
    img.onload = resolve
  })

  let targetW = img.width
  let targetH = img.height
  if (maxWidth.value > 0 && targetW > maxWidth.value) {
    targetH = Math.round((img.height * maxWidth.value) / img.width)
    targetW = maxWidth.value
  }

  dimensions.value = {
    width: img.width,
    height: img.height,
    outWidth: targetW,
    outHeight: targetH,
  }

  const canvas = document.createElement('canvas')
  canvas.width = targetW
  canvas.height = targetH
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.drawImage(img, 0, 0, targetW, targetH)

  const blob = await new Promise<Blob | null>(resolve =>
    canvas.toBlob(resolve, format.value, quality.value / 100),
  )
  if (!blob) return

  if (compressedUrl.value) URL.revokeObjectURL(compressedUrl.value)
  compressedUrl.value = URL.createObjectURL(blob)
  compressedSize.value = blob.size
}

const handleFile = (file?: File) => {
  if (!file || !file.type.startsWith('image/')) return
  if (originalPreview.value) URL.revokeObjectURL(originalPreview.value)
  originalFile.value = file
  originalPreview.value = URL.createObjectURL(file)
  compressImage()
}

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  handleFile(target.files?.[0])
}

const onDrop = (e: DragEvent) => {
  isDragging.value = false
  handleFile(e.dataTransfer?.files?.[0])
}

watch([quality, format, maxWidth], () => {
  if (originalFile.value) compressImage()
})

const downloadCompressed = () => {
  if (!compressedUrl.value || !originalFile.value) return
  const ext = formatOptions.find(f => f.value === format.value)?.ext || 'webp'
  const baseName = originalFile.value.name.replace(/\.[^.]+$/, '')
  const a = document.createElement('a')
  a.href = compressedUrl.value
  a.download = `${baseName}-compressed.${ext}`
  a.click()
}

onBeforeUnmount(() => {
  if (originalPreview.value) URL.revokeObjectURL(originalPreview.value)
  if (compressedUrl.value) URL.revokeObjectURL(compressedUrl.value)
})
</script>

<template>
  <div>
    <input
      ref="fileInput"
      type="file"
      accept="image/png,image/jpeg,image/webp"
      class="hidden"
      @change="onFileChange"
    >

    <!-- Empty Dropzone -->
    <div
      v-if="!originalFile"
      class="rounded-[28px] border-2 border-dashed p-10 sm:p-16 text-center transition-all cursor-pointer"
      :class="isDragging ? 'border-brand-primary bg-brand-primary/5 scale-[0.99]' : 'border-brand-primary/20 bg-brand-surface hover:border-brand-primary/50'"
      @click="fileInput?.click()"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="onDrop"
    >
      <div class="w-16 h-16 rounded-2xl bg-brand-primary text-brand-accent flex items-center justify-center mx-auto mb-5 shadow-sm">
        <i class="fa-solid fa-cloud-arrow-up text-2xl"></i>
      </div>
      <h3 class="text-lg sm:text-xl font-black text-brand-ink mb-2">
        {{ t.toolsPage.image.dropzoneTitle }}
      </h3>
      <p class="text-sm text-brand-ink-muted">
        {{ t.toolsPage.image.dropzoneHint }}
      </p>
    </div>

    <!-- Active Compressor Workspace -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Left Controls -->
      <div class="lg:col-span-6 space-y-6">
        <!-- Quality Slider -->
        <div class="bg-brand-surface rounded-2xl p-5">
          <div class="flex items-center justify-between mb-3">
            <label class="font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted">
              {{ t.toolsPage.image.qualityLabel }}
            </label>
            <span class="px-3 py-0.5 rounded-full bg-white font-mono text-sm font-black text-brand-primary shadow-xs">
              {{ quality }}%
            </span>
          </div>
          <input
            v-model.number="quality"
            type="range"
            min="10"
            max="100"
            class="w-full accent-brand-primary cursor-pointer"
          >
        </div>

        <!-- Format -->
        <div>
          <label class="block font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted mb-2.5">
            {{ t.toolsPage.image.formatLabel }}
          </label>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="opt in formatOptions"
              :key="opt.value"
              type="button"
              class="px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer"
              :class="format === opt.value ? 'bg-brand-primary text-white shadow-xs' : 'bg-brand-surface text-brand-ink-muted hover:text-brand-ink'"
              @click="format = opt.value"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <!-- Max Width -->
        <div>
          <label class="block font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted mb-2.5">
            {{ t.toolsPage.image.maxWidthLabel }}
          </label>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="opt in widthOptions"
              :key="opt.value"
              type="button"
              class="px-4 py-2 rounded-full font-mono text-xs font-bold transition-all cursor-pointer"
              :class="maxWidth === opt.value ? 'bg-brand-primary text-white shadow-xs' : 'bg-brand-surface text-brand-ink-muted hover:text-brand-ink'"
              @click="maxWidth = opt.value"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            class="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-brand-primary hover:bg-brand-ink text-white text-xs font-black transition-colors cursor-pointer"
            @click="downloadCompressed"
          >
            <i class="fa-solid fa-download text-[11px]"></i>
            <span>{{ t.toolsPage.image.downloadBtn }}</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center space-x-2 px-5 py-3 rounded-full bg-brand-surface hover:bg-brand-accent/45 text-brand-ink text-xs font-bold transition-colors cursor-pointer"
            @click="fileInput?.click()"
          >
            <i class="fa-solid fa-arrow-rotate-left text-[11px]"></i>
            <span>{{ t.toolsPage.image.changeBtn }}</span>
          </button>
        </div>
      </div>

      <!-- Right Preview & Savings -->
      <div class="lg:col-span-6 space-y-4">
        <div class="grid grid-cols-3 gap-3">
          <div class="bg-brand-surface rounded-2xl p-3.5 text-center">
            <div class="font-mono text-[10px] uppercase tracking-wider text-brand-ink-muted mb-1">
              {{ t.toolsPage.image.originalSize }}
            </div>
            <div class="font-mono text-sm font-black text-brand-ink">
              {{ formatBytes(originalFile.size) }}
            </div>
          </div>

          <div class="bg-brand-primary text-white rounded-2xl p-3.5 text-center">
            <div class="font-mono text-[10px] uppercase tracking-wider text-white/70 mb-1">
              {{ t.toolsPage.image.compressedSize }}
            </div>
            <div class="font-mono text-sm font-black text-brand-accent">
              {{ formatBytes(compressedSize) }}
            </div>
          </div>

          <div class="bg-brand-accent rounded-2xl p-3.5 text-center">
            <div class="font-mono text-[10px] uppercase tracking-wider text-brand-ink/75 mb-1">
              {{ t.toolsPage.image.savedLabel }}
            </div>
            <div class="font-mono text-sm font-black text-brand-ink">
              {{ savedPercent > 0 ? `-${savedPercent}%` : `${savedPercent}%` }}
            </div>
          </div>
        </div>

        <div class="bg-brand-surface rounded-[24px] p-4 flex flex-col items-center justify-center">
          <img
            v-if="compressedUrl"
            :src="compressedUrl"
            alt="Compressed Preview"
            class="max-h-64 w-auto rounded-xl object-contain shadow-xs"
          >
          <div class="mt-3 font-mono text-[11px] text-brand-ink-muted">
            {{ dimensions.outWidth }} × {{ dimensions.outHeight }} px
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

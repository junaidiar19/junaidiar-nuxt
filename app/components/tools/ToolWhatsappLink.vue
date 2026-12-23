<script setup lang="ts">
import { buildWhatsappLink, normalizeWhatsappPhone } from '~/utils/generalTools'

const emit = defineEmits<{
  makeQr: [url: string]
}>()

const { t } = useLang()

const phone = ref('082352106596')
const message = ref('Halo! Saya mau tanya seputar project web.')
const copied = ref(false)

const normalizedPhone = computed(() => normalizeWhatsappPhone(phone.value))
const waLink = computed(() => buildWhatsappLink(phone.value, message.value))

const currentTime = computed(() => {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
})

const quickTemplates = [
  'Halo! Saya mau tanya seputar project web.',
  'Permisi Kak, apakah produk ini masih tersedia?',
  'Halo, boleh minta info detail & pricelist-nya?',
]

const copyLink = async () => {
  if (!waLink.value || !import.meta.client) return
  await navigator.clipboard.writeText(waLink.value)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
    <!-- Left Inputs -->
    <div class="lg:col-span-6 space-y-5">
      <div>
        <div class="flex items-center justify-between mb-2">
          <label class="font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted">
            {{ t.toolsPage.whatsapp.phoneLabel }}
          </label>
          <span v-if="normalizedPhone" class="font-mono text-[11px] font-bold text-brand-primary">
            {{ t.toolsPage.whatsapp.formattedLabel }}: +{{ normalizedPhone }}
          </span>
        </div>

        <input
          v-model="phone"
          type="tel"
          :placeholder="t.toolsPage.whatsapp.phonePlaceholder"
          class="w-full px-4 py-3.5 rounded-2xl bg-brand-surface text-brand-ink font-mono text-sm sm:text-base font-bold focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
        >
      </div>

      <div>
        <div class="flex items-center justify-between mb-2">
          <label class="font-mono text-[11px] font-black uppercase tracking-widest text-brand-ink-muted">
            {{ t.toolsPage.whatsapp.messageLabel }}
          </label>
          <button
            v-if="message"
            type="button"
            class="text-xs font-bold text-brand-ink-muted hover:text-brand-primary transition-colors cursor-pointer"
            @click="message = ''"
          >
            {{ t.toolsPage.clearBtn }}
          </button>
        </div>

        <textarea
          v-model="message"
          rows="4"
          :placeholder="t.toolsPage.whatsapp.messagePlaceholder"
          class="w-full p-4 rounded-2xl bg-brand-surface text-brand-ink text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-brand-primary/30 resize-none"
        ></textarea>

        <div class="flex flex-wrap gap-2 mt-3">
          <button
            v-for="tpl in quickTemplates"
            :key="tpl"
            type="button"
            class="px-3.5 py-1.5 rounded-full bg-brand-surface hover:bg-brand-accent/45 text-brand-ink-muted hover:text-brand-ink text-xs font-semibold transition-colors cursor-pointer text-left"
            @click="message = tpl"
          >
            {{ tpl }}
          </button>
        </div>
      </div>

      <!-- Generated URL & Actions -->
      <div class="bg-brand-surface rounded-2xl p-4 space-y-3">
        <div class="font-mono text-xs text-brand-ink-muted break-all">
          {{ waLink || 'https://wa.me/...' }}
        </div>

        <div class="flex flex-wrap gap-2.5">
          <button
            type="button"
            :disabled="!waLink"
            class="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-brand-primary hover:bg-brand-ink text-white text-xs font-black transition-colors disabled:opacity-40 cursor-pointer"
            @click="copyLink"
          >
            <i class="fa-regular fa-copy text-[11px]"></i>
            <span>{{ copied ? t.toolsPage.copied : t.toolsPage.copyBtn }}</span>
          </button>

          <a
            v-if="waLink"
            :href="waLink"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-brand-accent hover:bg-brand-primary text-brand-ink hover:text-white text-xs font-black transition-colors"
          >
            <span>{{ t.toolsPage.whatsapp.openBtn }}</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </a>

          <button
            type="button"
            :disabled="!waLink"
            class="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full bg-white hover:bg-brand-primary/10 text-brand-ink text-xs font-bold transition-colors disabled:opacity-40 cursor-pointer"
            @click="emit('makeQr', waLink)"
          >
            <i class="fa-solid fa-qrcode text-[11px]"></i>
            <span>{{ t.toolsPage.whatsapp.makeQrBtn }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Right Authentic WhatsApp Chat Mockup -->
    <div class="lg:col-span-6 flex justify-center">
      <div class="w-full max-w-[360px] rounded-[28px] overflow-hidden shadow-[0_16px_45px_rgba(17,57,45,0.14)] border border-black/5">
        <!-- WhatsApp Top Bar -->
        <div class="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
          <div class="flex items-center space-x-2.5 min-w-0">
            <i class="fa-solid fa-arrow-left text-xs opacity-90"></i>
            <div class="w-9 h-9 rounded-full bg-[#25D366]/25 flex items-center justify-center shrink-0">
              <i class="fa-solid fa-user text-sm text-white/90"></i>
            </div>
            <div class="min-w-0">
              <div class="text-sm font-bold truncate leading-tight">
                +{{ normalizedPhone || '628xxxxxxxxxx' }}
              </div>
              <div class="text-[11px] text-white/75 leading-tight">
                online
              </div>
            </div>
          </div>

          <div class="flex items-center space-x-4 text-xs opacity-90 shrink-0">
            <i class="fa-solid fa-video"></i>
            <i class="fa-solid fa-phone"></i>
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
        </div>

        <!-- WhatsApp Chat Wallpaper Area -->
        <div
          class="bg-[#EFEAE2] px-4 py-5 min-h-[240px] flex flex-col justify-between relative"
          style="background-image: radial-gradient(rgba(17, 27, 33, 0.06) 1px, transparent 1px); background-size: 14px 14px;"
        >
          <div class="flex justify-center mb-4">
            <span class="px-3 py-1 rounded-lg bg-white/90 text-[10px] font-bold uppercase tracking-wider text-[#54656F] shadow-xs">
              Today
            </span>
          </div>

          <!-- Outgoing Green WhatsApp Bubble -->
          <div class="flex justify-end">
            <div class="relative max-w-[85%] bg-[#D9FDD3] text-[#111B21] rounded-xl rounded-tr-xs px-3.5 py-2 shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
              <p class="text-[13px] leading-relaxed whitespace-pre-wrap break-words pr-12">
                {{ message.trim() || '...' }}
              </p>
              <div class="flex items-center justify-end space-x-1 -mt-2 text-[10px] text-[#667781]">
                <span>{{ currentTime }}</span>
                <i class="fa-solid fa-check-double text-[#53BDEB] text-[10px]"></i>
              </div>
            </div>
          </div>
        </div>

        <!-- WhatsApp Bottom Composer Bar -->
        <div class="bg-[#F0F2F5] px-3 py-2.5 flex items-center space-x-2">
          <div class="flex-1 bg-white rounded-full px-3.5 py-2 flex items-center space-x-2.5 text-[#54656F] shadow-2xs min-w-0">
            <i class="fa-regular fa-face-smile text-sm shrink-0"></i>
            <span class="text-xs truncate text-[#667781]">
              {{ message.trim() || 'Message' }}
            </span>
          </div>
          <a
            v-if="waLink"
            :href="waLink"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send on WhatsApp"
            class="w-9 h-9 rounded-full bg-[#00A884] hover:bg-[#008f6f] text-white flex items-center justify-center shrink-0 transition-colors shadow-xs"
          >
            <i class="fa-solid fa-paper-plane text-xs"></i>
          </a>
          <span
            v-else
            class="w-9 h-9 rounded-full bg-[#00A884]/50 text-white flex items-center justify-center shrink-0"
          >
            <i class="fa-solid fa-paper-plane text-xs"></i>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ContactInfo } from '~/types/portfolio'

defineProps<{
  contact: Pick<ContactInfo, 'email' | 'whatsappUrl'>
}>()

const { t } = useLang()
</script>

<template>
  <section id="contact" class="bg-[#1a202c] overflow-hidden relative">
    <div class="flex flex-col lg:flex-row items-stretch min-h-[600px]">
      <!-- Left: Illustration -->
      <div class="lg:w-1/2 relative min-h-[400px] lg:min-h-full">
        <NuxtImg src="/img/cta-illustration.png" alt="Collaboration Illustration" loading="lazy" class="absolute inset-0 w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-r from-transparent to-[#1a202c] hidden lg:block"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-[#1a202c] to-transparent lg:hidden"></div>
        <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1a202c] to-transparent z-10 pointer-events-none"></div>
      </div>

      <!-- Right: CTA Content -->
      <div class="lg:w-1/2 flex items-center p-12 lg:p-24 relative z-10">
        <div class="max-w-xl">
          <span class="text-[#FF2D20] font-bold tracking-[0.2em] uppercase text-sm mb-6 block">{{ t.cta.badge }}</span>
          <h2 class="text-4xl lg:text-6xl font-extrabold text-white mb-8 tracking-tight leading-tight">
            {{ t.cta.title }}
          </h2>
          <p class="text-lg lg:text-xl text-gray-400 mb-12 max-w-2xl font-medium leading-relaxed">
            {{ t.cta.subtitle }}
          </p>

          <div class="flex flex-col sm:flex-row items-center gap-6 mb-16 sm:mb-4">
            <a :href="`mailto:${contact.email}`" class="w-full sm:w-auto px-10 py-5 bg-[#FF2D20] text-white rounded-2xl font-bold hover:bg-[#e02a1d] transition-all shadow-lg shadow-red-900/20 flex items-center justify-center space-x-3">
              <i class="fa-solid fa-envelope text-xl"></i>
              <span>{{ t.cta.emailMe }}</span>
            </a>
            <a
              :href="contact.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full sm:w-auto px-10 py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all flex items-center justify-center space-x-3 text-outfit"
            >
              <i class="fa-brands fa-whatsapp text-xl text-[#25D366]"></i>
              <span>{{ t.cta.whatsappMe }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Global Bottom Fade -->
    <div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#1a202c] via-[#1a202c]/80 to-transparent z-30 pointer-events-none"></div>
  </section>
</template>

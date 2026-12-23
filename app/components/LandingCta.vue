<script setup lang="ts">
import type { ContactInfo } from '~/types/portfolio'

defineProps<{
  contact: Pick<ContactInfo, 'email' | 'whatsappUrl'>
}>()

const { t } = useLang()
</script>

<template>
  <section id="contact" class="bg-brand-primary overflow-hidden relative">
    <div class="flex flex-col lg:flex-row items-stretch min-h-[540px]">
      <!-- Left: Illustration -->
      <div class="lg:w-1/2 relative min-h-[360px] lg:min-h-full">
        <NuxtImg src="/img/cta-illustration.png" alt="Collaboration Illustration" loading="lazy" class="absolute inset-0 w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-r from-transparent to-brand-primary hidden lg:block"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-brand-primary to-transparent lg:hidden"></div>
      </div>

      <!-- Right: CTA Content -->
      <div class="lg:w-1/2 flex items-center p-10 lg:p-20 relative z-10">
        <div class="max-w-xl">
          <span class="text-brand-accent font-bold tracking-[0.2em] uppercase text-xs mb-5 block">{{ t.cta.badge }}</span>
          <h2 class="text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
            {{ t.cta.title }}
          </h2>
          <p class="text-lg text-white/75 mb-10 max-w-2xl font-medium leading-relaxed">
            {{ t.cta.subtitle }}
          </p>

          <div class="flex flex-col sm:flex-row items-center gap-4">
            <a
              :href="`mailto:${contact.email}`"
              class="w-full sm:w-auto inline-flex items-center justify-center space-x-3 pl-6 pr-3 py-3 bg-brand-accent text-brand-ink rounded-full font-bold hover:bg-white transition-all shadow-lg"
            >
              <span>{{ t.cta.emailMe }}</span>
              <span class="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center">
                <i class="fa-solid fa-envelope text-xs"></i>
              </span>
            </a>
            <a
              :href="contact.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-7 py-4 bg-white/10 text-white rounded-full font-bold hover:bg-white/20 transition-all"
            >
              <i class="fa-brands fa-whatsapp text-lg text-brand-accent"></i>
              <span>{{ t.cta.whatsappMe }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

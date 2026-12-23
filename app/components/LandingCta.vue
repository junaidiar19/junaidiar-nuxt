<script setup lang="ts">
import type { ContactInfo } from '~/types/portfolio'

defineProps<{
  contact: Pick<ContactInfo, 'email' | 'whatsappUrl'>
}>()

const { t } = useLang()
</script>

<template>
  <section id="contact" class="py-16 lg:py-24 bg-brand-surface">
    <div data-aos="fade-up" class="max-w-7xl mx-auto px-6">
      <div class="relative overflow-hidden rounded-[40px] bg-brand-primary text-white p-8 sm:p-14 lg:p-20 shadow-[0_24px_60px_rgba(17,57,45,0.16)]">
        <!-- Subtle Tech Blueprint Grid & Glow -->
        <div
          class="absolute inset-0 opacity-[0.08] pointer-events-none"
          style="background-image: radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1px); background-size: 26px 26px;"
        ></div>
        <div class="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-brand-accent/15 blur-3xl pointer-events-none"></div>
        <div class="hidden lg:block absolute top-10 right-12 font-mono text-xs text-brand-accent/35 select-none pointer-events-none">
          &lt;collaborate /&gt;
        </div>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-7 text-outfit">
            <UiSectionBadge :label="t.cta.badge" variant="dark" class="mb-6" />
            <h2 class="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-5 tracking-tight leading-[1.08]">
              {{ t.cta.title }}
            </h2>
            <p class="text-base sm:text-lg text-white/75 max-w-xl leading-relaxed">
              {{ t.cta.subtitle }}
            </p>
          </div>

          <div class="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-4">
            <a
              :href="`mailto:${contact.email}`"
              class="inline-flex items-center justify-center space-x-3 pl-7 pr-3 py-3.5 bg-brand-accent text-brand-ink rounded-full font-bold hover:bg-white transition-all shadow-lg"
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
              class="inline-flex items-center justify-center space-x-3 px-7 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold transition-all"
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

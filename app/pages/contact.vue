<script setup lang="ts">
const { t } = useLang()
const { contact } = usePortfolio()

const copied = ref(false)

const copyEmail = async () => {
  if (!import.meta.client) return
  await navigator.clipboard.writeText(contact.email)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1800)
}

const channels = computed(() => [
  {
    label: 'WhatsApp',
    value: contact.whatsapp,
    href: contact.whatsappUrl,
    icon: 'fa-brands fa-whatsapp',
    badgeClass: 'bg-emerald-50 text-[#25D366]',
  },
  {
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: 'fa-solid fa-envelope',
    badgeClass: 'bg-red-50 text-[#FF2D20]',
  },
  {
    label: 'LinkedIn',
    value: 'Junaidi Abdul Rahman',
    href: contact.linkedin,
    icon: 'fa-brands fa-linkedin-in',
    badgeClass: 'bg-sky-50 text-[#0077B5]',
  },
  {
    label: 'GitHub',
    value: '@junaidiar19',
    href: contact.github,
    icon: 'fa-brands fa-github',
    badgeClass: 'bg-brand-surface text-brand-ink',
    spanFull: false,
  },
  {
    label: 'Instagram',
    value: '@junaidiar19',
    href: contact.instagram,
    icon: 'fa-brands fa-instagram',
    badgeClass: 'bg-pink-50 text-[#E1306C]',
    spanFull: true,
  },
])

useSeoMeta({
  title: () => t.value.contactPage.seoTitle,
  description: () => t.value.contactPage.seoDescription,
  ogTitle: () => t.value.contactPage.seoTitle,
  ogDescription: () => t.value.contactPage.seoDescription,
  ogImage: '/img/og-image.jpeg',
})
</script>

<template>
  <main>
    <section class="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      <!-- Subtle Tech Monospace Ornaments -->
      <div class="hidden lg:flex items-center space-x-2 absolute top-28 right-12 font-mono text-xs text-brand-primary/25 select-none pointer-events-none">
        <i class="fa-solid fa-terminal text-[10px]"></i>
        <span>&lt;say_hello /&gt;</span>
      </div>

      <div class="max-w-6xl mx-auto px-6 relative z-10">
        <!-- Casual Editorial Header -->
        <div class="max-w-3xl mb-14 text-outfit">
          <UiSectionBadge :label="t.contactPage.badge" variant="primary" class="mb-5" />
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-ink tracking-tight leading-[1.1] mb-5">
            <span>{{ t.contactPage.titlePrefix }}</span>
            <span class="editorial-highlight">{{ t.contactPage.titleHighlight }}</span>
          </h1>
          <p class="font-editorial italic text-2xl sm:text-3xl text-brand-primary leading-snug">
            {{ t.contactPage.subtitle }}
          </p>
        </div>

        <!-- Bento Contact Hub -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <!-- Left Featured Deep Forest Card -->
          <div class="lg:col-span-5 relative overflow-hidden rounded-[36px] bg-brand-primary text-white p-8 sm:p-10 flex flex-col justify-between gap-8 shadow-[0_20px_50px_rgba(17,57,45,0.16)]">
            <!-- Blueprint Dot-Grid & Watermark -->
            <div
              class="absolute inset-0 opacity-[0.08] pointer-events-none"
              style="background-image: radial-gradient(rgba(255, 255, 255, 0.55) 1px, transparent 1px); background-size: 24px 24px;"
            ></div>
            <div class="absolute -right-6 -bottom-6 text-white/[0.06] pointer-events-none select-none">
              <i class="fa-solid fa-mug-hot text-[9rem] -rotate-12"></i>
            </div>

            <div class="relative z-10 space-y-6">
              <div class="inline-flex items-center space-x-2.5 bg-white/10 px-4 py-2 rounded-full text-[11px] font-bold tracking-widest uppercase">
                <span class="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
                <span>{{ t.contactPage.availabilityBadge }}</span>
              </div>

              <div>
                <p class="font-mono text-[10px] font-black uppercase tracking-widest text-brand-accent mb-1.5">
                  {{ t.contactPage.locationLabel }}
                </p>
                <p class="text-xl sm:text-2xl font-black text-white leading-snug">
                  {{ t.contactPage.locationValue }}
                </p>
              </div>
            </div>

            <!-- 1-Click Direct Actions -->
            <div class="relative z-10 flex flex-col gap-3">
              <a
                :href="contact.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center space-x-3 pl-6 pr-3 py-3 bg-brand-accent text-brand-ink rounded-full font-bold text-sm hover:bg-white transition-colors shadow-md"
              >
                <span>{{ t.contactPage.whatsappCta }}</span>
                <span class="w-7 h-7 rounded-full bg-brand-primary text-white flex items-center justify-center">
                  <i class="fa-brands fa-whatsapp text-xs"></i>
                </span>
              </a>

              <button
                type="button"
                class="inline-flex items-center justify-center space-x-2.5 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-sm transition-colors"
                @click="copyEmail"
              >
                <i :class="copied ? 'fa-solid fa-check text-brand-accent' : 'fa-regular fa-copy text-brand-accent'" class="text-xs"></i>
                <span>{{ copied ? t.contactPage.copiedEmail : t.contactPage.copyEmail }}</span>
              </button>
            </div>
          </div>

          <!-- Right: 5 Sleek Uniform Channel Rows -->
          <div class="lg:col-span-7 flex flex-col justify-between gap-3">
            <a
              v-for="ch in channels"
              :key="ch.label"
              :href="ch.href"
              target="_blank"
              rel="noopener noreferrer"
              class="group bg-white rounded-[24px] px-5 py-4 shadow-xs hover:shadow-lg hover:translate-x-1 transition-all duration-300 flex items-center justify-between gap-4"
            >
              <div class="flex items-center space-x-4 min-w-0">
                <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" :class="ch.badgeClass">
                  <i :class="ch.icon" class="text-lg"></i>
                </div>
                <div class="min-w-0">
                  <p class="font-mono text-[10px] font-black uppercase tracking-widest text-brand-ink-muted">
                    {{ ch.label }}
                  </p>
                  <p class="text-sm sm:text-base font-black text-brand-ink group-hover:text-brand-primary transition-colors truncate">
                    {{ ch.value }}
                  </p>
                </div>
              </div>

              <span class="w-9 h-9 rounded-full bg-brand-surface group-hover:bg-brand-primary text-brand-ink-muted group-hover:text-brand-accent flex items-center justify-center shrink-0 transition-colors">
                <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

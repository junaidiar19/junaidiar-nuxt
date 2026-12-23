<script setup lang="ts">
const { t } = useLang()
const { contact } = usePortfolio()

const form = reactive({
  name: '',
  topic: '',
  message: '',
})

const composedBody = computed(() => {
  const lines = [
    form.name ? `Name: ${form.name}` : '',
    form.topic ? `Topic: ${form.topic}` : '',
    form.message ? `\n${form.message}` : '',
  ].filter(Boolean)

  return lines.join('\n')
})

const whatsappHref = computed(() => {
  const text = composedBody.value || 'Hi Junaidi, I would like to discuss a project.'
  return `${contact.whatsappUrl}?text=${encodeURIComponent(text)}`
})

const emailHref = computed(() => {
  const subject = form.topic || 'Project / Consulting Inquiry'
  const body = composedBody.value || 'Hi Junaidi,\n\nI would like to discuss...'
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

const channels = computed(() => [
  {
    label: 'WhatsApp',
    value: contact.whatsapp,
    href: contact.whatsappUrl,
    icon: 'fa-brands fa-whatsapp',
    color: 'text-[#25D366] bg-emerald-50',
  },
  {
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: 'fa-solid fa-envelope',
    color: 'text-[#FF2D20] bg-red-50',
  },
  {
    label: 'LinkedIn',
    value: 'Junaidi Abdul Rahman',
    href: contact.linkedin,
    icon: 'fa-brands fa-linkedin-in',
    color: 'text-[#0077B5] bg-sky-50',
  },
  {
    label: 'GitHub',
    value: '@junaidiar19',
    href: contact.github,
    icon: 'fa-brands fa-github',
    color: 'text-[#1a202c] bg-gray-100',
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
    <section class="pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div class="max-w-7xl mx-auto px-6">
        <div class="max-w-3xl mb-16 text-outfit">
          <UiSectionBadge :label="t.contactPage.badge" variant="red" class="mb-6" />
          <h1 class="text-4xl lg:text-6xl font-black text-brand-ink tracking-tight leading-tight mb-6">
            {{ t.contactPage.title }}
          </h1>
          <p class="text-lg lg:text-xl text-brand-ink-muted leading-relaxed">
            {{ t.contactPage.subtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <!-- Left: Availability & Direct Channels -->
          <div class="lg:col-span-5 space-y-6">
            <div class="p-8 rounded-[32px] bg-brand-primary text-white">
              <div class="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
                <span class="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
                <span>{{ t.contactPage.availabilityBadge }}</span>
              </div>
              <p class="text-xs font-black uppercase tracking-widest text-white/60 mb-2">
                {{ t.contactPage.locationLabel }}
              </p>
              <p class="text-xl font-bold">{{ t.contactPage.locationValue }}</p>
            </div>

            <div class="p-8 rounded-[32px] bg-white border border-brand-ink/5 space-y-4">
              <h2 class="text-lg font-black text-brand-ink mb-4">
                {{ t.contactPage.directChannelsTitle }}
              </h2>

              <a
                v-for="ch in channels"
                :key="ch.label"
                :href="ch.href"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center space-x-4 p-4 rounded-2xl bg-brand-surface border border-brand-ink/5 hover:border-brand-primary/30 hover:shadow-md transition-all group"
              >
                <div class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" :class="ch.color">
                  <i :class="ch.icon" class="text-xl"></i>
                </div>
                <div class="min-w-0">
                  <p class="text-[10px] font-black uppercase tracking-widest text-brand-ink-muted">{{ ch.label }}</p>
                  <p class="text-sm font-bold text-brand-ink group-hover:text-brand-primary transition-colors truncate">
                    {{ ch.value }}
                  </p>
                </div>
              </a>
            </div>
          </div>

          <!-- Right: Quick Message Builder -->
          <div class="lg:col-span-7 bg-white rounded-[40px] p-8 lg:p-12 border border-brand-ink/5 shadow-sm">
            <h2 class="text-2xl lg:text-3xl font-black text-brand-ink mb-2 tracking-tight">
              {{ t.contactPage.quickMessageTitle }}
            </h2>
            <p class="text-brand-ink-muted text-sm mb-8">
              {{ t.contactPage.quickMessageSubtitle }}
            </p>

            <div class="space-y-6">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label class="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">
                    {{ t.contactPage.nameLabel }}
                  </label>
                  <input
                    v-model="form.name"
                    type="text"
                    :placeholder="t.contactPage.namePlaceholder"
                    class="w-full px-4 py-3.5 rounded-2xl bg-white border border-gray-200 text-sm text-[#1a202c] focus:outline-none focus:border-[#FF2D20]"
                  >
                </div>

                <div>
                  <label class="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">
                    {{ t.contactPage.topicLabel }}
                  </label>
                  <input
                    v-model="form.topic"
                    type="text"
                    :placeholder="t.contactPage.topicPlaceholder"
                    class="w-full px-4 py-3.5 rounded-2xl bg-white border border-gray-200 text-sm text-[#1a202c] focus:outline-none focus:border-[#FF2D20]"
                  >
                </div>
              </div>

              <div>
                <label class="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">
                  {{ t.contactPage.messageLabel }}
                </label>
                <textarea
                  v-model="form.message"
                  rows="5"
                  :placeholder="t.contactPage.messagePlaceholder"
                  class="w-full px-4 py-3.5 rounded-2xl bg-white border border-gray-200 text-sm text-[#1a202c] focus:outline-none focus:border-[#FF2D20]"
                ></textarea>
              </div>

              <div class="flex flex-col sm:flex-row gap-4 pt-2">
                <a
                  :href="whatsappHref"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 px-8 py-4 bg-brand-primary text-white rounded-full font-bold hover:bg-brand-primary-hover transition-all flex items-center justify-center space-x-3"
                >
                  <i class="fa-brands fa-whatsapp text-lg text-brand-accent"></i>
                  <span>{{ t.contactPage.sendWhatsApp }}</span>
                </a>
                <a
                  :href="emailHref"
                  class="flex-1 px-8 py-4 bg-brand-accent text-brand-ink rounded-full font-bold hover:bg-brand-surface-muted transition-all flex items-center justify-center space-x-3"
                >
                  <i class="fa-solid fa-envelope text-lg"></i>
                  <span>{{ t.contactPage.sendEmail }}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
const { logoOptions, activeLogoId, defaultLogoId, initLogoFromStorage, selectLogo, resetLogo } = useLogo()
const { lang } = useLang()

onMounted(() => {
  initLogoFromStorage()
})

useHead({
  title: () => (lang.value === 'id' ? 'Pilih Logo Utama | Junaidi' : 'Logo Preview | Junaidi'),
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
  ],
})
</script>

<template>
  <main class="min-h-screen bg-brand-surface">
    <UiPageHero
      badge="Logo Sandbox"
      badge-variant="accent"
      :title-prefix="lang === 'id' ? 'Pilih ' : 'Pick '"
      :title-highlight="lang === 'id' ? 'Logo Utama' : 'Brand Logo'"
      :subtitle="
        lang === 'id'
          ? 'Klik salah satu opsi di bawah untuk melihat perubahan langsung di navbar & footer. Pilihan otomatis tersimpan di browser kamu.'
          : 'Click any option below to preview it live in the navbar and footer. Your choice is saved automatically in your browser.'
      "
      ornament-text="<brand_mark />"
      bottom-padding-class="pb-6 lg:pb-10"
    >
      <template #right>
        <div class="shrink-0">
          <button
            v-if="activeLogoId !== defaultLogoId"
            type="button"
            class="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white hover:bg-brand-primary text-brand-ink hover:text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
            @click="resetLogo"
          >
            <i class="fa-solid fa-rotate-left text-[11px]"></i>
            <span>{{ lang === 'id' ? 'Reset ke Default' : 'Reset to Default' }}</span>
          </button>
        </div>
      </template>
    </UiPageHero>

    <section class="max-w-7xl mx-auto px-6 pb-20 lg:pb-28">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <button
          v-for="(option, index) in logoOptions"
          :key="option.id"
          type="button"
          class="group text-left rounded-[28px] p-6 bg-white shadow-sm hover:shadow-lg transition-all border-2 cursor-pointer"
          :class="
            activeLogoId === option.id
              ? 'border-brand-primary ring-4 ring-brand-primary/10'
              : 'border-transparent hover:border-brand-primary/25'
          "
          @click="selectLogo(option.id)"
        >
          <!-- Header -->
          <div class="flex items-start justify-between gap-4 mb-5">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1">
                <span class="text-xs font-bold text-brand-ink-muted">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <h2 class="text-lg font-bold text-brand-ink">
                  {{ option.name }}
                </h2>
                <span
                  v-if="option.isDefault"
                  class="px-2 py-0.5 rounded-full bg-brand-surface-muted text-brand-ink-muted text-[10px] font-bold uppercase tracking-wider"
                >
                  Default
                </span>
              </div>
              <p class="text-sm text-brand-ink-muted leading-relaxed">
                {{ option.tagline }}
              </p>
            </div>

            <span
              class="shrink-0 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors"
              :class="
                activeLogoId === option.id
                  ? 'bg-brand-primary text-white'
                  : 'bg-brand-surface text-brand-ink-muted group-hover:text-brand-primary'
              "
            >
              <i v-if="activeLogoId === option.id" class="fa-solid fa-check text-[10px]"></i>
              <span>
                {{
                  activeLogoId === option.id
                    ? (lang === 'id' ? 'Aktif' : 'Active')
                    : (lang === 'id' ? 'Pilih' : 'Select')
                }}
              </span>
            </span>
          </div>

          <!-- Light & Dark Previews -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-2xl bg-brand-surface p-6 flex items-center justify-center border border-black/5">
              <BrandLogo :variant="option.id" size="md" />
            </div>
            <div class="rounded-2xl bg-brand-ink p-6 flex items-center justify-center">
              <BrandLogo :variant="option.id" size="md" inverted />
            </div>
          </div>

          <!-- Large Mark Preview -->
          <div class="mt-3 rounded-2xl bg-brand-surface-muted/60 px-6 py-4 flex items-center justify-between">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-brand-ink-muted">
              {{ lang === 'id' ? 'Preview Ukuran Besar' : 'Large Preview' }}
            </span>
            <BrandLogo :variant="option.id" size="lg" />
          </div>
        </button>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const { lang } = useLang()

const statusCode = computed(() => props.error?.statusCode || 500)

const errorCopy = computed(() => {
  const isId = lang.value === 'id'

  if (statusCode.value === 404) {
    return {
      badge: isId ? 'Halaman Tidak Ditemukan' : 'Page Not Found',
      title: isId ? 'Kayaknya halaman ini pindah atau belum ada.' : 'This page seems to have moved or does not exist.',
      desc: isId
        ? 'Cek lagi URL yang kamu buka, atau balik ke beranda dan lanjut jelajahi proyek maupun artikel.'
        : 'Double-check the URL, or head back home to keep exploring projects and articles.',
      showReload: false,
    }
  }

  if (statusCode.value === 403) {
    return {
      badge: isId ? 'Akses Ditolak' : 'Access Denied',
      title: isId ? 'Kamu nggak punya akses ke halaman ini.' : 'You do not have permission to view this page.',
      desc: isId
        ? 'Kalau menurut kamu ini seharusnya bisa dibuka, coba hubungi lewat halaman kontak.'
        : 'If you believe this is a mistake, feel free to reach out via the contact page.',
      showReload: false,
    }
  }

  if (statusCode.value >= 500) {
    return {
      badge: isId ? 'Gangguan Server' : 'Server Error',
      title: isId ? 'Ada kendala sementara di sisi kami.' : 'Something went wrong on our side.',
      desc: isId
        ? 'Coba muat ulang halaman beberapa saat lagi. Kalau masih muncul, silakan kabari lewat kontak.'
        : 'Try refreshing in a moment. If the issue keeps happening, let me know via the contact page.',
      showReload: true,
    }
  }

  return {
    badge: isId ? 'Terjadi Kesalahan' : 'Unexpected Error',
    title: props.error?.statusMessage || (isId ? 'Permintaan belum bisa diproses.' : 'Unable to process this request.'),
    desc: isId
      ? 'Tenang, kamu bisa balik ke beranda atau coba muat ulang halamannya.'
      : 'You can return home or try reloading this page.',
    showReload: true,
  }
})

const goHome = () => clearError({ redirect: '/' })
const goTo = (path: string) => clearError({ redirect: path })
const reloadPage = () => {
  if (import.meta.client) {
    window.location.reload()
  }
}

useHead({
  title: () => `${statusCode.value} — ${errorCopy.value.badge} | Junaidi`,
})
</script>

<template>
  <div class="min-h-screen bg-brand-surface text-brand-ink flex flex-col">
    <!-- Minimal Header -->
    <header class="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
      <button type="button" class="cursor-pointer" @click="goHome">
        <BrandLogo />
      </button>

      <button
        type="button"
        class="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white hover:bg-brand-primary text-brand-ink hover:text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
        @click="goHome"
      >
        <i class="fa-solid fa-arrow-left text-[10px]"></i>
        <span>{{ lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home' }}</span>
      </button>
    </header>

    <!-- Error Content -->
    <main class="flex-1 flex items-center justify-center px-6 py-12">
      <div class="w-full max-w-2xl text-center">
        <div class="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white shadow-xs text-[11px] font-bold uppercase tracking-[0.16em] text-brand-primary mb-6">
          <span class="w-2 h-2 rounded-full bg-brand-accent"></span>
          <span>{{ errorCopy.badge }}</span>
        </div>

        <div class="relative inline-block mb-4">
          <span class="block text-[6.5rem] sm:text-[8.5rem] font-black leading-none tracking-tight text-brand-primary/15 select-none">
            {{ statusCode }}
          </span>
        </div>

        <h1 class="text-2xl sm:text-4xl font-bold text-brand-ink tracking-tight leading-tight mb-4">
          {{ errorCopy.title }}
        </h1>

        <p class="text-base sm:text-lg text-brand-ink-muted leading-relaxed max-w-xl mx-auto mb-9">
          {{ errorCopy.desc }}
        </p>

        <!-- Primary & Secondary Actions -->
        <div class="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            class="inline-flex items-center space-x-3 pl-6 pr-2.5 py-2.5 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full font-bold text-sm shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
            @click="goHome"
          >
            <span>{{ lang === 'id' ? 'Ke Beranda' : 'Go Home' }}</span>
            <span class="w-8 h-8 rounded-full bg-brand-accent text-brand-ink flex items-center justify-center">
              <i class="fa-solid fa-house text-xs"></i>
            </span>
          </button>

          <button
            v-if="errorCopy.showReload"
            type="button"
            class="inline-flex items-center space-x-2 px-5 py-3 bg-white hover:bg-brand-surface-muted text-brand-ink rounded-full font-bold text-sm shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
            @click="reloadPage"
          >
            <i class="fa-solid fa-rotate-right text-xs"></i>
            <span>{{ lang === 'id' ? 'Coba Lagi' : 'Try Again' }}</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center space-x-2 px-5 py-3 bg-white hover:bg-brand-surface-muted text-brand-ink rounded-full font-bold text-sm shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
            @click="goTo('/projects')"
          >
            <i class="fa-solid fa-layer-group text-xs text-brand-primary"></i>
            <span>{{ lang === 'id' ? 'Lihat Proyek' : 'View Projects' }}</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center space-x-2 px-5 py-3 bg-white hover:bg-brand-surface-muted text-brand-ink rounded-full font-bold text-sm shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
            @click="goTo('/contact')"
          >
            <i class="fa-solid fa-paper-plane text-xs text-brand-primary"></i>
            <span>{{ lang === 'id' ? 'Kontak' : 'Contact' }}</span>
          </button>
        </div>
      </div>
    </main>

    <footer class="w-full max-w-7xl mx-auto px-6 py-6 text-center text-xs font-medium text-brand-ink-muted/80">
      &copy; {{ new Date().getFullYear() }} Junaidi A. Rahman
    </footer>
  </div>
</template>

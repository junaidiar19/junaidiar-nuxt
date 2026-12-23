<script setup lang="ts">
const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const router = useRouter()
const { t, lang } = useLang()
const { projects } = usePortfolio()

const query = ref('')
const activeIndex = ref(0)
const inputRef = ref<HTMLInputElement | null>(null)

const { data: articles } = await useAsyncData(
  'quick-search-articles',
  () =>
    queryCollection('articles')
      .select('path', 'title', 'category', 'readTime', 'date', 'lang')
      .where('published', '=', true)
      .order('date', 'DESC')
      .all(),
  {
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
  },
)

interface SearchItem {
  id: string
  group: string
  title: string
  subtitle?: string
  to: string
  icon: string
}

const allItems = computed<SearchItem[]>(() => {
  const pages: SearchItem[] = t.value.nav.items.map(item => ({
    id: `page-${item.to}`,
    group: lang.value === 'id' ? 'Halaman' : 'Pages',
    title: item.label,
    subtitle: item.to,
    to: item.to,
    icon: 'fa-solid fa-compass',
  }))

  const toolsList: SearchItem[] = [
    { id: 'tool-qr', group: 'Tools', title: t.value.toolsPage.tabs.qr, subtitle: '/tools', to: '/tools?tool=qr', icon: 'fa-solid fa-qrcode' },
    { id: 'tool-wa', group: 'Tools', title: t.value.toolsPage.tabs.whatsapp, subtitle: '/tools', to: '/tools?tool=whatsapp', icon: 'fa-brands fa-whatsapp' },
    { id: 'tool-pw', group: 'Tools', title: t.value.toolsPage.tabs.password, subtitle: '/tools', to: '/tools?tool=password', icon: 'fa-solid fa-key' },
    { id: 'tool-img', group: 'Tools', title: t.value.toolsPage.tabs.image, subtitle: '/tools', to: '/tools?tool=image', icon: 'fa-solid fa-image' },
    { id: 'tool-wc', group: 'Tools', title: t.value.toolsPage.tabs.wordCounter, subtitle: '/tools', to: '/tools?tool=wordCounter', icon: 'fa-solid fa-align-left' },
    { id: 'tool-pomo', group: 'Tools', title: t.value.toolsPage.tabs.pomodoro, subtitle: '/tools', to: '/tools?tool=pomodoro', icon: 'fa-solid fa-stopwatch' },
  ]

  const projectItems: SearchItem[] = projects.map(p => ({
    id: `proj-${p.title}`,
    group: lang.value === 'id' ? 'Proyek' : 'Projects',
    title: p.title,
    subtitle: [p.tag, ...(p.stack ?? []).slice(0, 2)].join(' • '),
    to: `/projects?project=${encodeURIComponent(p.title)}`,
    icon: 'fa-solid fa-layer-group',
  }))

  const articleItems: SearchItem[] = (articles.value ?? [])
    .filter(a => (a.lang ?? 'id') === lang.value)
    .map(a => ({
    id: `art-${a.path}`,
    group: lang.value === 'id' ? 'Artikel' : 'Articles',
    title: a.title,
    subtitle: `${a.category} • ${a.readTime}`,
    to: a.path,
    icon: 'fa-solid fa-feather-pointed',
  }))

  return [...pages, ...toolsList, ...projectItems, ...articleItems]
})

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) {
    return allItems.value.slice(0, 10)
  }

  return allItems.value
    .filter(
      item =>
        item.title.toLowerCase().includes(q)
        || (item.subtitle?.toLowerCase().includes(q) ?? false)
        || item.group.toLowerCase().includes(q),
    )
    .slice(0, 12)
})

watch(query, () => {
  activeIndex.value = 0
})

watch(
  () => props.open,
  async (val) => {
    if (!import.meta.client) return
    document.body.style.overflow = val ? 'hidden' : ''
    if (val) {
      query.value = ''
      activeIndex.value = 0
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

const navigateToItem = (item?: SearchItem) => {
  if (!item) return
  emit('close')
  router.push(item.to)
}

const handleKeydown = (e: KeyboardEvent) => {
  if (!props.open) return

  if (e.key === 'Escape') {
    e.preventDefault()
    emit('close')
    return
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (filteredItems.value.length > 0) {
      activeIndex.value = (activeIndex.value + 1) % filteredItems.value.length
    }
    return
  }
  if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (filteredItems.value.length > 0) {
      activeIndex.value = (activeIndex.value - 1 + filteredItems.value.length) % filteredItems.value.length
    }
    return
  }
  if (e.key === 'Enter') {
    e.preventDefault()
    navigateToItem(filteredItems.value[activeIndex.value])
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="search-modal" :duration="{ enter: 150, leave: 100 }">
      <div
        v-if="open"
        role="dialog"
        aria-modal="true"
        aria-label="Quick Search"
        class="fixed inset-0 z-[130] flex items-start justify-center p-4 sm:pt-20 overflow-hidden"
      >
        <!-- Backdrop -->
        <div
          class="search-backdrop fixed inset-0 bg-brand-ink/55 backdrop-blur-xs"
          aria-hidden="true"
          @click="emit('close')"
        ></div>

        <!-- Command Palette Panel -->
        <div class="search-panel relative z-10 w-full max-w-xl bg-brand-surface rounded-[24px] overflow-hidden shadow-2xl text-outfit">
          <!-- Input Bar -->
          <div class="flex items-center px-5 py-4 bg-white gap-3">
            <i class="fa-solid fa-magnifying-glass text-brand-primary text-sm shrink-0"></i>
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              :placeholder="lang === 'id' ? 'Cari halaman, project, tools, atau artikel...' : 'Search pages, projects, tools, or articles...'"
              class="flex-1 bg-transparent text-sm sm:text-base text-brand-ink placeholder:text-brand-ink-muted focus:outline-none"
            >
            <button
              type="button"
              class="px-2.5 py-1 rounded-lg bg-brand-surface text-[10px] font-bold text-brand-ink-muted hover:text-brand-ink cursor-pointer"
              @click="emit('close')"
            >
              ESC
            </button>
          </div>

          <!-- Results -->
          <div class="max-h-[55vh] overflow-y-auto overscroll-contain p-3 space-y-1">
            <template v-if="filteredItems.length">
              <button
                v-for="(item, idx) in filteredItems"
                :key="item.id"
                type="button"
                class="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-colors cursor-pointer"
                :class="activeIndex === idx ? 'bg-brand-primary text-white' : 'hover:bg-white text-brand-ink'"
                @mouseenter="activeIndex = idx"
                @click="navigateToItem(item)"
              >
                <div class="flex items-center space-x-3 min-w-0">
                  <span
                    class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs"
                    :class="activeIndex === idx ? 'bg-white/15 text-brand-accent' : 'bg-white text-brand-primary shadow-2xs'"
                  >
                    <i :class="item.icon"></i>
                  </span>
                  <div class="min-w-0">
                    <div class="text-sm font-bold truncate">
                      {{ item.title }}
                    </div>
                    <div
                      v-if="item.subtitle"
                      class="text-[11px] truncate"
                      :class="activeIndex === idx ? 'text-white/70' : 'text-brand-ink-muted'"
                    >
                      {{ item.subtitle }}
                    </div>
                  </div>
                </div>

                <span
                  class="px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0"
                  :class="activeIndex === idx ? 'bg-brand-accent text-brand-ink' : 'bg-brand-surface-muted text-brand-ink-muted'"
                >
                  {{ item.group }}
                </span>
              </button>
            </template>

            <div v-else class="py-10 text-center text-sm text-brand-ink-muted">
              {{ lang === 'id' ? 'Tidak ada hasil yang cocok.' : 'No matching results found.' }}
            </div>
          </div>

          <!-- Footer Hints -->
          <div class="px-5 py-2.5 bg-white/70 flex items-center justify-between text-[10px] text-brand-ink-muted">
            <div class="flex items-center space-x-3">
              <span>↑↓ {{ lang === 'id' ? 'navigasi' : 'navigate' }}</span>
              <span>↵ {{ lang === 'id' ? 'buka' : 'open' }}</span>
            </div>
            <span>Ctrl / ⌘ + /</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search-modal-enter-active .search-backdrop {
  transition: opacity 150ms ease-out;
}
.search-modal-leave-active .search-backdrop {
  transition: opacity 100ms ease-in;
}
.search-modal-enter-from .search-backdrop,
.search-modal-leave-to .search-backdrop {
  opacity: 0;
}

.search-modal-enter-active .search-panel {
  transition: opacity 150ms ease-out, transform 150ms ease-out;
}
.search-modal-leave-active .search-panel {
  transition: opacity 100ms ease-in, transform 100ms ease-in;
}
.search-modal-enter-from .search-panel,
.search-modal-leave-to .search-panel {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
}
</style>

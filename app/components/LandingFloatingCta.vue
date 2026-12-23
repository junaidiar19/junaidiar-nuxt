<script setup lang="ts">
import type { ContactInfo } from '~/types/portfolio'

defineProps<{
  contact: Pick<ContactInfo, 'whatsappUrl'>
}>()

const { t } = useLang()
const show = ref(false)
const visible = ref(true)
let lastScroll = 0

const handleScroll = () => {
  const currentScroll = window.scrollY
  show.value = currentScroll > 500

  if (currentScroll > lastScroll && currentScroll > 200) {
    visible.value = false
  } else {
    visible.value = true
  }
  lastScroll = currentScroll
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <Transition
    enter-active-class="transition ease-out duration-300"
    enter-from-class="opacity-0 translate-y-10 scale-90"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-active-class="transition ease-in duration-200"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 translate-y-10 scale-90"
  >
    <div
      v-if="show"
      class="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-4 sm:bottom-8 sm:right-6 z-40 lg:hidden"
      :class="{ 'translate-y-0 opacity-100': visible, 'translate-y-20 opacity-0': !visible }"
      style="transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);"
    >
      <a
        :href="contact.whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center space-x-3 bg-brand-primary text-white p-2 pr-5 rounded-full shadow-xl active:scale-95 transition-transform relative"
      >
        <div class="w-11 h-11 bg-brand-accent rounded-full flex items-center justify-center text-brand-ink">
          <i class="fa-brands fa-whatsapp text-xl"></i>
        </div>
        <div class="flex flex-col">
          <span class="text-[10px] font-black uppercase tracking-widest leading-none opacity-80">{{ t.floatingCta.kicker }}</span>
          <span class="text-sm font-black tracking-tight">{{ t.floatingCta.label }}</span>
        </div>
      </a>
    </div>
  </Transition>
</template>

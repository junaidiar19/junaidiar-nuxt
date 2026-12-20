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
      class="fixed bottom-8 right-6 z-[100] lg:hidden"
      :class="{ 'translate-y-0 opacity-100': visible, 'translate-y-20 opacity-0': !visible }"
      style="transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);"
    >
      <a
        :href="contact.whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center space-x-3 bg-[#FF2D20] text-white p-2 pr-6 rounded-full group active:scale-95 transition-transform relative"
        style="box-shadow: 0 8px 30px rgba(255, 45, 32, 0.45);"
      >
        <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#FF2D20] shadow-inner">
          <i class="fa-brands fa-whatsapp text-2xl"></i>
        </div>
        <div class="flex flex-col">
          <span class="text-[10px] font-black uppercase tracking-widest leading-none opacity-80">{{ t.floatingCta.kicker }}</span>
          <span class="text-sm font-black tracking-tight">{{ t.floatingCta.label }}</span>
        </div>

        <!-- Pulsing decorator -->
        <span class="absolute -top-1 -right-1 flex h-4 w-4">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
        </span>
      </a>
    </div>
  </Transition>
</template>

import { onMounted, onUnmounted, ref } from 'vue'

/**
 * Tracks window scroll state and currently active section ID with automatic listener cleanup.
 */
export const useScrollSpy = (sectionIds: readonly string[], offset = 100) => {
  const scrolled = ref(false)
  const activeSection = ref('')

  const handleScroll = () => {
    const y = window.scrollY
    scrolled.value = y > 20

    let current = ''
    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el && y >= el.offsetTop - offset) {
        current = id
      }
    }
    activeSection.value = current
  }

  onMounted(() => {
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  return {
    scrolled,
    activeSection,
  }
}

import AOS from 'aos'
import 'aos/dist/aos.css'

export default defineNuxtPlugin((nuxtApp) => {
  if (!import.meta.client) return

  onNuxtReady(() => {
    AOS.init({
      once: true,
      duration: 450,
      offset: 40,
      easing: 'ease-out-cubic',
    })
  })

  nuxtApp.hook('page:finish', () => {
    setTimeout(() => {
      AOS.refreshHard()
    }, 60)
  })
})

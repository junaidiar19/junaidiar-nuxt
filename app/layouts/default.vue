<script setup lang="ts">
const { lang } = useLang()
const { contact } = usePortfolio()

useHead({
  htmlAttrs: {
    lang,
  },
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <LandingNavbar />
    <div class="flex-1">
      <slot />
    </div>
    <LandingFooter :contact="contact" />
    <LandingFloatingCta :contact="contact" />
  </div>
</template>

<script setup lang="ts">
const { lang } = useLang()

useHead({
  htmlAttrs: {
    lang: () => lang.value,
  },
})
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="var(--color-brand-accent)" :height="3" />
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

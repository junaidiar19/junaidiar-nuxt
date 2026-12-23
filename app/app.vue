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
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

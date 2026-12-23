---
title: "Pola Komponen & Composable di Vue 3 yang Nyaman Dirawat"
description: "Cara rapi memisahkan UI component, composable reaktif, dan pure utility function di Vue 3 biar kode tetap enak dibaca dan gampang di-test."
date: "2026-12-18"
category: "Vue"
readTime: "5 min read"
lang: "id"
translationKey: "vue-best-practice"
tags: ["Vue", "Best Practice", "TypeScript"]
published: true
---

Pas baru pindah ke Composition API di Vue 3, gampang banget kebablasan numpuk semuanya di satu file `.vue`: fetch API, state filter, validasi form, format tanggal, sampai template HTML 500 baris. Awalnya nggak masalah, tapi begitu mau nambah fitur atau refactor, file-nya mulai bikin sakit mata.

Biar tetap rapi waktu proyek makin besar, biasanya paling nyaman membagi kode ke 3 tempat dengan peran masing-masing:

![Pemisahan komponen, composable, dan pure utils di Vue 3](/img/articles/vue-composable-pattern.svg)

- **Component (`.vue`)**: Fokus di tampilan UI, terima `props`, dan kirim event lewat `emits`.
- **Composable (`use*.ts`)**: Tempatnya state reaktif (`ref`, `computed`), panggilan API, dan *lifecycle* yang bisa dipakai ulang lintas halaman.
- **Pure Utils (`.ts`)**: Fungsi murni (format tanggal, hitung harga, parsing string) tanpa ketergantungan Vue — enak banget buat di-unit test.

## Biasakan Pakai Typed Props & Emits

Di Vue 3 + TypeScript, langsung definisikan tipe `defineProps` dan `defineEmits` supaya autocomplete jalan dan error langsung ketahuan sebelum sempat ke browser:

```vue
<script setup lang="ts">
import type { Project } from '~/types/portfolio'

defineProps<{
  project: Project
  selected?: boolean
}>()

const emit = defineEmits<{
  select: [project: Project]
}>()
</script>
```

## Kapan Pakai `computed` vs `watch`?

Ini yang paling sering ketukar pas pakai Composition API:
- Pakai **`computed`** kalau kamu cuma mau ngolah data turunan dari state lain (misalnya `filteredProjects` yang dihitung dari `projects` + `searchQuery`).
- Pakai **`watch`** khusus buat *side-effect*—misalnya nyimpen preferensi ke `localStorage`, nge-fetch ulang data saat ID berubah, atau me-reset halaman pagination ke 1.

## Patokan Cepat

Nggak perlu langsung pecah semua hal jadi composable sejak baris pertama. Kalau logic-nya cuma dipakai di satu komponen dan masih ringkas, taruh aja di situ dulu. Baru ekstrak ke `composables/use*.ts` atau `utils/*.ts` begitu mulai dipakai di lebih dari satu tempat, atau file `.vue`-nya udah kerasa kepanjangan.

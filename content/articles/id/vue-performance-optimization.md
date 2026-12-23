---
title: "Optimasi Performa Vue 3 & Nuxt: Bundle Ringan & Rendering Anti-Lag"
description: "Tips praktis bikin rendering lebih mulus dan bundle lebih ringan di aplikasi Vue 3 serta Nuxt, baik di laptop maupun HP."
date: "2026-12-19"
category: "Vue"
readTime: "5 min read"
lang: "id"
translationKey: "vue-optimization"
tags: ["Vue", "Nuxt", "Performance"]
published: true
---

Pernah buka web Vue yang tampilannya kelihatan simpel, tapi pas di-scroll agak patah-patah atau loading awalnya kerasa berat di HP? Biasanya biang keroknya cuma dua: **bundle JS yang kegedean** atau **reactivity Vue yang kerja terlalu berat**.

![3 pilar optimasi performa di Vue 3 dan Nuxt](/img/articles/vue-perf-pipeline.svg)

Berikut 4 *quick wins* yang biasanya paling cepat kerasa efeknya di *real project*.

## 1. Lazy Load Komponen yang Berat

Modal detail yang kompleks, rich text editor, atau library chart nggak perlu ikut di-load pas halaman pertama kali dibuka—apalagi kalau user belum tentu ngeklik fitur itu.

```ts
const HeavyChartModal = defineAsyncComponent(
  () => import('~/components/HeavyChartModal.vue'),
)
```

Kalau pakai Nuxt, lebih praktis lagi: cukup tambahin prefix `Lazy` di nama komponennya, misalnya `<LazyProjectDetailModal />`.

## 2. Pakai `computed`, Bukan Method di Template

Kalau kamu manggil function langsung di template (`{{ formatSummary(items) }}`), function itu bakal jalan terus setiap kali komponen re-render. Dengan `computed`, hasilnya di-cache dan baru dihitung ulang kalau data sumbernya benar-benar berubah.

## 3. Gunakan `shallowRef` untuk Data yang Besar

Pas nampilin ratusan sampai ribuan baris data statis (kayak log transaksi atau arsip katalog), `ref()` bikin setiap properti di dalam array jadi reaktif secara mendalam. Ganti ke `shallowRef()` bikin penggunaan memori jauh lebih hemat dan scroll jadi lebih mulus.

## 4. Debounce Input Search & Kompres Gambar

- Kasih jeda *debounce* sekitar `250–300ms` di input pencarian yang nembak API, biar server nggak dibanjiri request setiap kali user ngetik satu huruf.
- Konversi gambar ke format **WebP** dan tambahin `loading="lazy"` buat gambar yang posisinya di bawah (belum kelihatan pas halaman pertama dibuka).

## Cara Cepat Cek Bottleneck

Sebelum nebak-nebak bagian mana yang bikin berat, buka tab **Network** di DevTools buat lihat file JS atau gambar mana yang ukurannya paling bengkak, lalu cek tab **Performance / Timeline** di Vue DevTools buat lihat komponen mana yang paling sering re-render.

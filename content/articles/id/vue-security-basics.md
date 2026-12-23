---
title: "Keamanan Frontend di Vue & Nuxt: Cegah XSS, Kebocoran Token, dan Celah Client-Side"
description: "Cara mengamankan aplikasi Vue 3 dan Nuxt dari celah XSS, salah simpan token di localStorage, sampai kebocoran environment variable."
date: "2026-12-20"
category: "Vue"
readTime: "5 min read"
lang: "id"
translationKey: "vue-security"
tags: ["Vue", "Nuxt", "Security"]
published: true
---

Masih banyak yang mikir urusan keamanan itu 100% kerjaan backend. Padahal di *real project*, satu celah kecil di frontend Vue atau Nuxt (kayak pakai `v-html` sembarangan atau nyimpen token sensitif di tempat yang salah) udah cukup buat bikin akun user dibajak.

Aturan dasarnya simpel: apa pun yang sampai ke browser user (HTML, bundle JS, state Pinia, sampai `NUXT_PUBLIC_*`) sifatnya publik. Siapa aja bisa intip dan ubah lewat DevTools, jadi semua validasi final dan secret key tetap wajib tinggal di backend.

![Trust boundary antara Browser Client dan Backend Server](/img/articles/vue-trust-boundary.svg)

## 1. Hati-hati Pakai `v-html` (Celah XSS)

Secara default, teks di dalam `{{ content }}` otomatis di-escape sama Vue jadi aman dari script berbahaya. Tapi begitu kamu pakai `v-html`, browser bakal langsung ngeksekusi tag HTML dan JavaScript yang ada di dalamnya.

### Before (Rawan XSS)
```vue
<div v-html="userBio" />
```

### After (Disanitasi Dulu)
```ts
import DOMPurify from 'dompurify'

const safeBio = computed(() => DOMPurify.sanitize(props.userBio))
```

```vue
<div v-html="safeBio" />
```

## 2. Jangan Asal Taruh Token di `localStorage`

Nyimpen token auth di `localStorage` memang gampang, tapi risikonya besar: kalau sampai ada satu celah XSS aja di halaman (bahkan dari script pihak ketiga), JavaScript bisa langsung baca dan nyuri token tersebut.

Untuk aplikasi web modern (misalnya Laravel Sanctum + Nuxt), jauh lebih aman pakai **HttpOnly + Secure + SameSite Cookie** karena tokennya nggak bisa disentuh lewat JavaScript di browser.

## 3. Pisahkan Secret Key dari `NUXT_PUBLIC_`

Semua variable yang masuk ke `runtimeConfig.public` atau prefix `VITE_` bakal ikut kebawa ke bundle browser dan bisa dilihat siapa saja. Jadi API key sensitif (seperti payment gateway atau AI API) wajib cuma ada di server-side `runtimeConfig`.

## Pegangan Simpel di Frontend

Validasi form di Vue itu fungsinya untuk bikin UX enak, sedangkan validasi keamanan asli tetap harus ada di backend. Hindari `v-html` kecuali input-nya udah disanitasi, biasakan pasang `rel="noopener noreferrer"` di link eksternal `target="_blank"`, dan pastikan nggak ada secret key yang nyasar ke bundle client.

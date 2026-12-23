---
title: "Keamanan Frontend di Vue & Nuxt: Cegah XSS, Kebocoran Token, dan Celah Client-Side"
description: "Cara mengamankan aplikasi Vue 3 dan Nuxt dari serangan XSS, salah simpan token di localStorage, dan kebocoran environment variable."
date: "2026-12-20"
category: "Vue"
readTime: "5 min read"
lang: "id"
translationKey: "vue-security"
tags: ["Vue", "Nuxt", "Security"]
published: true
---

Banyak developer mengira urusan keamanan cuma tanggung jawab backend. Padahal satu celah kecil di frontend Vue atau Nuxt—seperti memakai `v-html` sembarangan atau menaruh token sensitif di tempat yang salah—cukup untuk membuat akun user dibajak.

## Analogi Sederhana: Etalase Kaca vs Brankas

Apa pun yang dikirim ke browser user (HTML, bundle JS, state Pinia, sampai `NUXT_PUBLIC_*`) itu seperti **etalase kaca di depan toko**: siapa pun bisa melihat dan memodifikasinya lewat DevTools. Semua validasi final dan kunci rahasia wajib disimpan di **brankas belakang** (backend/server).

![Trust boundary antara Browser Client dan Backend Server](/img/articles/vue-trust-boundary.svg)

## 1. Hati-hati dengan `v-html` (Celah XSS)

Secara default, Vue meng-escape teks di `{{ content }}` sehingga aman dari script berbahaya. Tapi begitu kita memakai `v-html`, browser akan langsung mengeksekusi tag HTML dan JavaScript di dalamnya.

### Before (Berisiko XSS)
```vue
<div v-html="userBio" />
```

### After (Aman dengan Sanitasi)
```ts
import DOMPurify from 'dompurify'

const safeBio = computed(() => DOMPurify.sanitize(props.userBio))
```

```vue
<div v-html="safeBio" />
```

## 2. Simpan Session di `HttpOnly` Cookie, Bukan `localStorage`

Menyimpan token auth sensitif di `localStorage` membuatnya mudah dibaca jika sewaktu-waktu terjadi celah XSS. Untuk aplikasi web modern (Laravel Sanctum / Nuxt SSR), gunakan **HttpOnly + Secure + SameSite Cookie** sehingga JavaScript di browser tidak bisa mengakses token tersebut.

## 3. Jangan Taruh Secret Key di `NUXT_PUBLIC_`

Setiap variable di `runtimeConfig.public` akan ikut terbawa ke bundle browser. Secret API key (payment gateway, AI API, mail server) wajib hanya ada di server `runtimeConfig`.

## Checklist Keamanan Vue & Nuxt

- [ ] Hindari `v-html` kecuali input sudah disanitasi (`DOMPurify`).
- [ ] Jangan pernah menyimpan API secret key di prefix `VITE_` atau `NUXT_PUBLIC_`.
- [ ] Validasi form di frontend itu untuk UX; validasi & otorisasi asli tetap wajib di backend.
- [ ] Gunakan cookie `HttpOnly` + `Secure` untuk session login bila memungkinkan.
- [ ] Pastikan link eksternal `target="_blank"` selalu memakai `rel="noopener noreferrer"`.

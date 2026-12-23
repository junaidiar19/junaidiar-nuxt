---
title: "Frontend Security in Vue & Nuxt: Preventing XSS, Token Leaks, and Client-Side Bugs"
description: "Practical ways to protect Vue 3 and Nuxt apps from XSS via v-html, unsafe localStorage tokens, and leaked environment variables."
date: "2026-12-20"
category: "Vue"
readTime: "5 min read"
lang: "en"
translationKey: "vue-security"
tags: ["Vue", "Nuxt", "Security"]
published: true
---

It's easy to assume security is only the backend's job. Yet a single mistake in Vue or Nuxt—like unsafe `v-html` or storing sensitive tokens in the wrong place—can expose user accounts completely.

## A Simple Analogy: Glass Display vs Back-Room Safe

Everything shipped to the browser (HTML, JS bundles, Pinia state, `NUXT_PUBLIC_*`) is a **glass display**: anyone can inspect and alter it via DevTools. Real authorization and secrets always belong in the **back-room safe** (your backend server).

![Trust boundary between Browser Client and Backend Server](/img/articles/vue-trust-boundary.svg)

## 1. Be Careful with `v-html` (XSS)

Vue escapes `{{ content }}` automatically. The moment you use `v-html`, untrusted HTML/JS runs straight in the browser.

### Before (XSS Risk)
```vue
<div v-html="userBio" />
```

### After (Sanitized)
```ts
import DOMPurify from 'dompurify'

const safeBio = computed(() => DOMPurify.sanitize(props.userBio))
```

## 2. Prefer `HttpOnly` Cookies Over `localStorage`

Tokens in `localStorage` can be read by any injected script. For modern web apps (Laravel Sanctum / Nuxt SSR), prefer **HttpOnly + Secure + SameSite cookies**.

## 3. Never Put Secrets in `NUXT_PUBLIC_`

Anything inside `runtimeConfig.public` is bundled directly into client JavaScript. Keep payment, AI, and mail API keys strictly inside server-only `runtimeConfig`.

## Vue & Nuxt Security Checklist

- [ ] Sanitize any dynamic `v-html` input with `DOMPurify`.
- [ ] Never expose secret keys via `VITE_` or `NUXT_PUBLIC_`.
- [ ] Treat client-side validation as UX only—always validate & authorize on the server.
- [ ] Use `HttpOnly` + `Secure` cookies for sessions whenever possible.
- [ ] Add `rel="noopener noreferrer"` to external `target="_blank"` links.

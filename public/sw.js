const CACHE_NAME = 'junaidi-offline-v1'
const PRECACHE_URLS = ['/', '/about', '/projects', '/tools', '/articles', '/contact', '/favicon.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS).catch(() => {}))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.searchParams.has('t')) return

  // Cache-first for versioned build assets and images
  if (url.pathname.startsWith('/_nuxt/') || url.pathname.startsWith('/img/') || url.pathname === '/favicon.png') {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached
        return fetch(request).then((response) => {
          if (response.ok) {
            const clone = response.clone()
            caches.open(CACHE_NAME).then(cache => cache.put(request, clone))
          }
          return response
        })
      }),
    )
    return
  }

  // Network-first with cache fallback for pages and Nuxt Content payloads
  if (request.mode === 'navigate' || url.pathname.startsWith('/__nuxt_content/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone()
            caches.open(CACHE_NAME).then(cache => cache.put(request, clone))
          }
          return response
        })
        .catch(() => caches.match(request).then(cached => cached || caches.match('/'))),
    )
  }
})

/**
 * Service Worker for offline image caching
 * Caches book cover images for better performance
 */

const CACHE_NAME = 'booklet-images-v1'
const IMAGE_CACHE_TIMEOUT = 5000 // 5 seconds

// Image URLs to cache
const imageDomains = [
  'covers.openlibrary.org',
  'bookcover.longitood.com',
  'images.unsplash.com'
]

/**
 * Check if URL is an image we should cache
 */
function shouldCacheImage(url) {
  return imageDomains.some(domain => url.includes(domain))
}

/**
 * Install event - create cache
 */
self.addEventListener('install', (event) => {
  console.log('[SW] Installing service worker...')
  self.skipWaiting()
})

/**
 * Activate event - clean old caches
 */
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating service worker...')
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName.startsWith('booklet-images-')) {
            console.log('[SW] Deleting old cache:', cacheName)
            return caches.delete(cacheName)
          }
        })
      )
    })
  )
  return self.clients.claim()
})

/**
 * Fetch event - cache strategy for images
 * Strategy: Network first with cache fallback and timeout
 */
self.addEventListener('fetch', (event) => {
  const { request } = event

  // Only handle GET requests for images
  if (request.method !== 'GET' || !shouldCacheImage(request.url)) {
    return
  }

  event.respondWith(
    // Try network first with timeout
    Promise.race([
      fetch(request).then((response) => {
        // Only cache successful responses
        if (response.ok) {
          const responseClone = response.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseClone)
          })
        }
        return response
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Network timeout')), IMAGE_CACHE_TIMEOUT)
      )
    ]).catch(() => {
      // Network failed, try cache
      return caches.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          console.log('[SW] Serving from cache:', request.url)
          return cachedResponse
        }
        // Return empty 1x1 transparent gif as last resort
        return new Response(
          new Blob([
            atob('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7')
          ]),
          { headers: { 'Content-Type': 'image/gif' } }
        )
      })
    })
  )
})

/**
 * Message event - handle commands from main thread
 */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CLEAR_IMAGE_CACHE') {
    caches.delete(CACHE_NAME).then(() => {
      console.log('[SW] Image cache cleared')
      event.ports[0].postMessage({ success: true })
    })
  }
})

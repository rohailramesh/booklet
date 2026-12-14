/**
 * Composable for loading book covers with fallback strategy
 */

import { ref, onMounted } from 'vue'
import { getCachedImageUrl, cacheImageUrl } from '@/utils/imageCache'

interface UseBookCoverOptions {
  isbn: string
  initialUrl?: string
  eager?: boolean // Skip lazy loading
}

export function useBookCover(options: UseBookCoverOptions) {
  const { isbn, initialUrl, eager = false } = options

  const imageUrl = ref<string>('')
  const isLoading = ref(true)
  const hasError = ref(false)
  const loadAttempts = ref(0)

  // Fallback sources in priority order
  const sources = [
    // 1. Cached URL (if exists)
    () => getCachedImageUrl(isbn),
    
    // 2. Initial URL provided (from DB)
    () => initialUrl,
    
    // 3. Longitood API (primary)
    async () => {
      try {
        const res = await fetch(`https://bookcover.longitood.com/bookcover/${isbn}`, {
          signal: AbortSignal.timeout(5000) // 5 second timeout
        })
        if (res.ok) {
          const data = await res.json()
          return data.url || null
        }
      } catch (error) {
        console.warn('Longitood cover fetch failed:', error)
      }
      return null
    },
    
    // 4. OpenLibrary (fallback)
    () => `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg`,
    
    // 5. Placeholder (last resort)
    () => null
  ]

  /**
   * Try loading image from a URL
   */
  const tryLoadImage = (url: string): Promise<boolean> => {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => resolve(true)
      img.onerror = () => resolve(false)
      img.src = url
    })
  }

  /**
   * Load cover through fallback chain
   */
  const loadCover = async () => {
    isLoading.value = true
    hasError.value = false
    loadAttempts.value = 0

    for (const source of sources) {
      loadAttempts.value++
      
      try {
        const url = typeof source === 'function' ? await source() : source
        
        if (!url) continue // Skip empty sources

        // Test if image loads successfully
        const loaded = await tryLoadImage(url)
        
        if (loaded) {
          imageUrl.value = url
          isLoading.value = false
          
          // Cache successful load (except placeholders)
          if (url.includes('covers.openlibrary.org')) {
            cacheImageUrl(isbn, url, 'openlibrary')
          } else if (url.includes('longitood.com')) {
            cacheImageUrl(isbn, url, 'longitood')
          }
          
          return // Success!
        }
      } catch (error) {
        console.warn(`Cover load attempt ${loadAttempts.value} failed:`, error)
      }
    }

    // All sources failed
    hasError.value = true
    isLoading.value = false
    imageUrl.value = '' // Will show placeholder
  }

  /**
   * Retry loading cover
   */
  const retry = () => {
    loadCover()
  }

  // Load immediately if eager, otherwise wait for mount
  if (eager) {
    loadCover()
  } else {
    onMounted(() => {
      loadCover()
    })
  }

  return {
    imageUrl,
    isLoading,
    hasError,
    loadAttempts,
    retry
  }
}

/**
 * Image cache utility using localStorage
 * Stores successful image URLs to avoid repeated failed requests
 */

const CACHE_KEY_PREFIX = 'booklet_img_cache_'
const CACHE_VERSION = 'v1'
const MAX_CACHE_AGE = 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds

interface CachedImage {
  url: string
  timestamp: number
  source: 'longitood' | 'openlibrary' | 'placeholder'
}

/**
 * Get cached image URL for ISBN
 */
export function getCachedImageUrl(isbn: string): string | null {
  try {
    const key = `${CACHE_KEY_PREFIX}${CACHE_VERSION}_${isbn}`
    const cached = localStorage.getItem(key)
    
    if (!cached) return null
    
    const data: CachedImage = JSON.parse(cached)
    const age = Date.now() - data.timestamp
    
    // Check if cache is expired
    if (age > MAX_CACHE_AGE) {
      localStorage.removeItem(key)
      return null
    }
    
    return data.url
  } catch (error) {
    console.warn('Failed to read image cache:', error)
    return null
  }
}

/**
 * Cache successful image URL
 */
export function cacheImageUrl(
  isbn: string,
  url: string,
  source: CachedImage['source']
): void {
  try {
    const key = `${CACHE_KEY_PREFIX}${CACHE_VERSION}_${isbn}`
    const data: CachedImage = {
      url,
      timestamp: Date.now(),
      source
    }
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.warn('Failed to cache image URL:', error)
  }
}

/**
 * Clear all image cache
 */
export function clearImageCache(): void {
  try {
    const keys = Object.keys(localStorage)
    keys.forEach((key) => {
      if (key.startsWith(CACHE_KEY_PREFIX)) {
        localStorage.removeItem(key)
      }
    })
  } catch (error) {
    console.warn('Failed to clear image cache:', error)
  }
}

/**
 * Remove specific ISBN from cache
 */
export function removeCachedImage(isbn: string): void {
  try {
    const key = `${CACHE_KEY_PREFIX}${CACHE_VERSION}_${isbn}`
    localStorage.removeItem(key)
  } catch (error) {
    console.warn('Failed to remove cached image:', error)
  }
}

/**
 * Service Worker registration utility
 */

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) {
    console.warn('Service Worker not supported in this browser')
    return null
  }

  try {
    const registration = await navigator.serviceWorker.register('/sw.js', {
      scope: '/'
    })

    console.log('Service Worker registered successfully:', registration.scope)

    // Handle updates
    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing
      if (newWorker) {
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            console.log('New Service Worker available, page will reload on next visit')
          }
        })
      }
    })

    return registration
  } catch (error) {
    console.error('Service Worker registration failed:', error)
    return null
  }
}

export async function unregisterServiceWorker(): Promise<boolean> {
  if (!('serviceWorker' in navigator)) {
    return false
  }

  try {
    const registration = await navigator.serviceWorker.ready
    const unregistered = await registration.unregister()
    console.log('Service Worker unregistered:', unregistered)
    return unregistered
  } catch (error) {
    console.error('Service Worker unregistration failed:', error)
    return false
  }
}

export async function clearImageCache(): Promise<boolean> {
  if (!('serviceWorker' in navigator)) {
    return false
  }

  try {
    const registration = await navigator.serviceWorker.ready
    const activeWorker = registration.active
    
    if (activeWorker) {
      return new Promise((resolve) => {
        const messageChannel = new MessageChannel()
        messageChannel.port1.onmessage = (event) => {
          resolve(event.data.success || false)
        }
        activeWorker.postMessage(
          { type: 'CLEAR_IMAGE_CACHE' },
          [messageChannel.port2]
        )
      })
    }
    return false
  } catch (error) {
    console.error('Failed to clear image cache:', error)
    return false
  }
}

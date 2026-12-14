<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useBookCover } from '@/composables/useBookCover'

interface Props {
  isbn: string
  initialUrl?: string
  alt?: string
  width?: string
  height?: string
  eager?: boolean // Skip lazy loading
  showSkeleton?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  alt: 'Book cover',
  width: '100%',
  height: 'auto',
  eager: false,
  showSkeleton: true
})

const imgRef = ref<HTMLImageElement | null>(null)
const isInView = ref(false)

// Only load if eager or in viewport
const shouldLoad = ref(props.eager)

const { imageUrl, isLoading, hasError, retry } = useBookCover({
  isbn: props.isbn,
  initialUrl: props.initialUrl,
  eager: props.eager || shouldLoad.value
})

// Intersection Observer for lazy loading
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (props.eager) return // Skip observer if eager loading

  if (imgRef.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isInView.value) {
            isInView.value = true
            shouldLoad.value = true
          }
        })
      },
      {
        rootMargin: '50px' // Start loading 50px before entering viewport
      }
    )

    observer.observe(imgRef.value)
  } else {
    // Fallback for browsers without IntersectionObserver
    shouldLoad.value = true
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<template>
  <div
    ref="imgRef"
    class="book-cover-wrapper"
    :style="{ width: props.width, height: props.height }"
  >
    <!-- Loading skeleton -->
    <div v-if="isLoading && showSkeleton" class="book-cover-skeleton">
      <div class="skeleton-shimmer"></div>
      <i class="bi bi-image skeleton-icon"></i>
    </div>

    <!-- Actual image -->
    <img
      v-else-if="imageUrl && !hasError"
      :src="imageUrl"
      :alt="props.alt"
      class="book-cover-image"
      loading="lazy"
      decoding="async"
    />

    <!-- Error state / Placeholder -->
    <div v-else class="book-cover-placeholder">
      <i class="bi bi-book placeholder-icon"></i>
      <button v-if="hasError" @click="retry" class="retry-btn" title="Retry loading image">
        <i class="bi bi-arrow-clockwise"></i>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Book Cover Component - Full dark mode support via CSS variables */
.book-cover-wrapper {
  position: relative;
  display: inline-block;
  overflow: hidden;
  background: #f8f9fa;
  border-radius: 4px;
}

.book-cover-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

/* Skeleton loader */
.book-cover-skeleton {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 150px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.skeleton-shimmer {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.5) 50%,
    transparent 100%
  );
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.skeleton-icon {
  font-size: 2rem;
  color: #ccc;
  z-index: 1;
}

/* Placeholder */
.book-cover-placeholder {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 150px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.placeholder-icon {
  font-size: 2.5rem;
  color: rgba(255, 255, 255, 0.9);
}

.retry-btn {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.9rem;
  color: #333;
}

.retry-btn:hover {
  background: white;
  transform: scale(1.1);
}

.retry-btn:active {
  transform: scale(0.95);
}
</style>

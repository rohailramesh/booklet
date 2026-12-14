<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)
const isScrolling = ref(false)

const handleScroll = () => {
  // Show button after scrolling down 300px
  isVisible.value = window.scrollY > 300
}

const scrollToTop = () => {
  isScrolling.value = true
  
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
  
  // Reset scrolling state after animation
  setTimeout(() => {
    isScrolling.value = false
  }, 1000)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // Check initial scroll position
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <Transition name="scroll-fade">
    <button
      v-if="isVisible"
      @click="scrollToTop"
      class="scroll-to-top"
      :class="{ 'is-scrolling': isScrolling }"
      aria-label="Scroll to top"
      title="Back to top"
    >
      <i class="bi bi-arrow-up"></i>
    </button>
  </Transition>
</template>

<style scoped>
/* ==========================================
   SCROLL TO TOP BUTTON
   ========================================== */

.scroll-to-top {
  position: fixed;
  bottom: 6rem; /* Above theme toggle button */
  right: 2rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--booklet-forest);
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  z-index: 999;
  box-shadow: 0 4px 12px rgba(45, 62, 43, 0.3);
  transition: all 0.3s ease;
  font-size: 1.25rem;
}

.scroll-to-top:hover {
  background: var(--booklet-charcoal);
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(45, 62, 43, 0.4);
}

.scroll-to-top:active {
  transform: translateY(-1px);
}

.scroll-to-top.is-scrolling {
  animation: scrollPulse 1s ease;
}

@keyframes scrollPulse {
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-5px) scale(1.05);
  }
}

/* Dark Mode */
[data-theme="dark"] .scroll-to-top {
  background: var(--booklet-green);
  color: var(--booklet-bg-ivory);
  box-shadow: 0 4px 12px rgba(140, 166, 135, 0.3);
}

[data-theme="dark"] .scroll-to-top:hover {
  background: var(--booklet-green-light);
  box-shadow: 0 6px 16px rgba(140, 166, 135, 0.4);
}

/* Fade transition */
.scroll-fade-enter-active,
.scroll-fade-leave-active {
  transition: all 0.3s ease;
}

.scroll-fade-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.8);
}

.scroll-fade-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.8);
}

/* Responsive - Adjust position on mobile */
@media (max-width: 768px) {
  .scroll-to-top {
    bottom: 5.5rem; /* Above theme toggle */
    right: 1.5rem;
    width: 44px;
    height: 44px;
    font-size: 1.125rem;
  }
}

@media (max-width: 480px) {
  .scroll-to-top {
    bottom: 5rem; /* Above theme toggle */
    right: 1rem;
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
}

/* Ensure button doesn't interfere with other fixed elements */
@media (max-width: 768px) {
  /* Adjust if feedback form or other elements overlap */
  .scroll-to-top {
    z-index: 999;
  }
}
</style>

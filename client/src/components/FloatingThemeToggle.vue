<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <button
    @click="toggleTheme"
    class="floating-theme-toggle"
    :aria-label="theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
    :title="theme === 'light' ? 'Dark mode' : 'Light mode'"
  >
    <i v-if="theme === 'light'" class="bi bi-moon-stars-fill"></i>
    <i v-else class="bi bi-sun-fill"></i>
  </button>
</template>

<style scoped>
/* ==========================================
   FLOATING THEME TOGGLE (MOBILE)
   ========================================== */

.floating-theme-toggle {
  position: fixed;
  bottom: 2rem; /* At bottom, scroll-to-top goes above */
  right: 2rem;
  width: 48px;
  height: 48px;
  display: none; /* Hidden on desktop, shown on mobile */
  align-items: center;
  justify-content: center;
  background: var(--booklet-surface-white);
  color: var(--booklet-text-dark);
  border: 2px solid var(--booklet-border);
  border-radius: 50%;
  cursor: pointer;
  z-index: 998; /* Below scroll-to-top (999) */
  box-shadow: 0 4px 12px rgba(42, 45, 46, 0.15);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 1.25rem;
}

.floating-theme-toggle:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(42, 45, 46, 0.2);
  border-color: var(--booklet-green);
  color: var(--booklet-green);
}

.floating-theme-toggle:active {
  transform: translateY(-1px);
}

/* Dark mode styling */
[data-theme="dark"] .floating-theme-toggle {
  background: var(--booklet-surface-white);
  border-color: var(--booklet-border);
  color: var(--booklet-text-dark);
}

[data-theme="dark"] .floating-theme-toggle:hover {
  border-color: var(--booklet-green);
  color: var(--booklet-green);
}

/* Icon smooth transition */
.floating-theme-toggle i {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.floating-theme-toggle:active i {
  transform: scale(0.9);
}

/* Show only on mobile/tablet */
@media (max-width: 991px) {
  .floating-theme-toggle {
    display: flex;
  }
}

/* Adjust positioning on smaller mobile screens */
@media (max-width: 768px) {
  .floating-theme-toggle {
    bottom: 1.5rem;
    right: 1.5rem;
    width: 44px;
    height: 44px;
    font-size: 1.125rem;
  }
}

@media (max-width: 480px) {
  .floating-theme-toggle {
    bottom: 1rem;
    right: 1rem;
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
}

</style>

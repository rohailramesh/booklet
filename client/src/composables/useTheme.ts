import { ref, watch, onMounted } from 'vue'

const theme = ref<'light' | 'dark'>('light')

export function useTheme() {
  // Initialize theme from localStorage or system preference
  const initTheme = () => {
    const savedTheme = localStorage.getItem('booklet-theme') as 'light' | 'dark' | null
    
    if (savedTheme) {
      theme.value = savedTheme
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme.value = 'dark'
    }
    
    applyTheme(theme.value)
  }

  // Apply theme to document
  const applyTheme = (newTheme: 'light' | 'dark') => {
    if (newTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }

  // Toggle theme
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  // Watch for theme changes and persist
  watch(theme, (newTheme) => {
    applyTheme(newTheme)
    localStorage.setItem('booklet-theme', newTheme)
  })

  // Initialize on mount
  onMounted(() => {
    initTheme()
  })

  return {
    theme,
    toggleTheme
  }
}

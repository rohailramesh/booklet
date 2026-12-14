<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const authStore = useAuthStore()
const router = useRouter()
const { theme, toggleTheme } = useTheme()

const appTitle = ref('BOOKLET')
const navbarCollapsed = ref(true)

// Menu items
const menuItems = ref([
  { title: 'Home', path: '/', icon: 'bi-house-door' },
  { title: 'Sign Up', path: '/signup', icon: 'bi-person-plus' },
  { title: 'Sign In', path: '/signin', icon: 'bi-box-arrow-in-right' },
  { title: 'My Books', path: '/books', icon: 'bi-book' },
  { title: 'Add Book', path: '/books/add', icon: 'bi-upc-scan' },
  { title: 'Profile', path: '/profile', icon: 'bi-person-circle' }
])

const isAuthenticated = computed(() => authStore.isAuthenticated)

const menuItemsFiltered = computed(() => {
  return menuItems.value.filter((item) => {
    if (isAuthenticated.value) {
      return !['/signin', '/signup'].includes(item.path)
    } else {
      return !['/books', '/books/add', '/profile'].includes(item.path)
    }
  })
})

const logout = async () => {
  await authStore.logout()
  router.replace({ name: 'signin' })
  navbarCollapsed.value = true
}
</script>

<template>
  <nav class="booklet-nav">
    <div class="booklet-nav-container">
      <!-- Brand -->
      <router-link
        class="booklet-nav-brand"
        to="/"
        @click="navbarCollapsed = true"
      >
        <img src="/booklet-logo.png" alt="BOOKLET" class="nav-logo" />
      </router-link>

      <!-- Desktop Menu -->
      <div class="booklet-nav-menu">
        <router-link
          v-for="item in menuItemsFiltered"
          :key="item.title"
          :to="item.path"
          class="booklet-nav-link"
          active-class="active"
        >
          {{ item.title }}
        </router-link>

        <!-- Theme Toggle -->
        <button 
          @click="toggleTheme" 
          class="theme-toggle"
          :aria-label="theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
        >
          <i :class="theme === 'light' ? 'bi bi-moon-fill' : 'bi bi-sun-fill'"></i>
        </button>

        <!-- Logout (authenticated only) -->
        <button
          v-if="isAuthenticated"
          class="booklet-nav-logout"
          @click="logout"
        >
          <i class="bi bi-box-arrow-right"></i>
          <span>Logout</span>
        </button>
      </div>

      <!-- Mobile toggle -->
      <button
        class="booklet-nav-toggle"
        type="button"
        @click="navbarCollapsed = !navbarCollapsed"
        :aria-expanded="!navbarCollapsed"
        aria-label="Toggle navigation"
      >
        <i :class="navbarCollapsed ? 'bi bi-list' : 'bi bi-x-lg'"></i>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div v-if="!navbarCollapsed" class="booklet-nav-mobile">
      <router-link
        v-for="item in menuItemsFiltered"
        :key="item.title"
        :to="item.path"
        class="booklet-nav-mobile-link"
        active-class="active"
        @click="navbarCollapsed = true"
      >
        <i :class="['bi', item.icon]"></i>
        <span>{{ item.title }}</span>
      </router-link>

      <!-- Theme Toggle Mobile -->
      <button 
        @click="toggleTheme" 
        class="booklet-nav-mobile-link theme-toggle-mobile"
        :aria-label="theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'"
      >
        <i :class="theme === 'light' ? 'bi bi-moon-fill' : 'bi bi-sun-fill'"></i>
        <span>{{ theme === 'light' ? 'Dark Mode' : 'Light Mode' }}</span>
      </button>

      <!-- Logout (authenticated only) -->
      <button
        v-if="isAuthenticated"
        class="booklet-nav-mobile-link logout"
        @click="logout"
      >
        <i class="bi bi-box-arrow-right"></i>
        <span>Logout</span>
      </button>
    </div>
  </nav>
</template>

<style scoped>
/* BOOKLET Navigation - Minimal & Clean */
.booklet-nav {
  background-color: var(--booklet-surface-white);
  border-bottom: 1px solid var(--booklet-border);
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: var(--booklet-shadow-sm);
}

.booklet-nav-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Brand */
.booklet-nav-brand {
  display: flex;
  align-items: center;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.booklet-nav-brand:hover {
  opacity: 0.8;
}

.nav-logo {
  height: 36px;
  width: auto;
}

/* Desktop Menu */
.booklet-nav-menu {
  display: none;
  align-items: center;
  gap: 0.5rem;
}

.booklet-nav-link {
  padding: 0.5rem 1rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--booklet-text-body);
  text-decoration: none;
  border-radius: var(--booklet-radius-sm);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.booklet-nav-link:hover {
  color: var(--booklet-text-dark);
  background-color: var(--booklet-bg-page);
}

.booklet-nav-link.active {
  color: var(--booklet-green);
  background-color: var(--booklet-green-bg);
  font-weight: 600;
}

.booklet-nav-logout {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  margin-left: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--booklet-text-muted);
  background: transparent;
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius-sm);
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--booklet-font-sans);
}

.booklet-nav-logout:hover {
  color: var(--booklet-text-dark);
  border-color: var(--booklet-border-dark);
  background-color: var(--booklet-bg-page);
}

.booklet-nav-logout i {
  font-size: 1rem;
}

/* Mobile Toggle */
.booklet-nav-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  background: transparent;
  border: none;
  color: var(--booklet-text-dark);
  cursor: pointer;
  border-radius: var(--booklet-radius-sm);
  transition: all 0.2s ease;
}

.booklet-nav-toggle:hover {
  background-color: var(--booklet-bg-page);
}

.booklet-nav-toggle i {
  font-size: 1.5rem;
}

/* Mobile Menu */
.booklet-nav-mobile {
  background-color: var(--booklet-surface-white);
  border-top: 1px solid var(--booklet-border);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.booklet-nav-mobile-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--booklet-text-body);
  text-decoration: none;
  border-radius: var(--booklet-radius-sm);
  transition: all 0.2s ease;
  background: transparent;
  border: none;
  font-family: var(--booklet-font-sans);
  cursor: pointer;
  width: 100%;
  text-align: left;
}

.booklet-nav-mobile-link:hover {
  color: var(--booklet-text-dark);
  background-color: var(--booklet-bg-page);
}

.booklet-nav-mobile-link.active {
  color: var(--booklet-green);
  background-color: var(--booklet-green-bg);
  font-weight: 600;
}

/* Theme Toggle */
.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: transparent;
  border: 1px solid var(--booklet-border);
  border-radius: 50%;
  color: var(--booklet-text-body);
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 1rem;
  margin-left: 0.5rem;
}

.theme-toggle:hover {
  background: var(--booklet-green-bg);
  color: var(--booklet-green);
  border-color: var(--booklet-green);
}

.theme-toggle-mobile {
  width: 100%;
  justify-content: flex-start;
  border: none;
  border-radius: 8px;
  margin-left: 0;
  padding: 0.875rem 1.25rem;
}

.booklet-nav-mobile-link i {
  font-size: 1.25rem;
  width: 1.5rem;
  text-align: center;
}

.booklet-nav-mobile-link.logout {
  color: var(--booklet-text-muted);
  margin-top: 0.5rem;
  border-top: 1px solid var(--booklet-border);
  padding-top: 1.25rem;
}

/* Desktop breakpoint */
@media (min-width: 992px) {
  .booklet-nav-menu {
    display: flex;
  }

  .booklet-nav-toggle {
    display: none;
  }

  .booklet-nav-mobile {
    display: none;
  }
}

/* Mobile spacing */
@media (max-width: 991px) {
  .booklet-nav-container {
    padding: 0 1rem;
    height: 64px;
  }

  .nav-logo {
    height: 32px;
  }
}
</style>

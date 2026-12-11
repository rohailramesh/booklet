<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

// Fetch user details on mount
onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/signin')
    return
  }
  await authStore.getUser()
})

// Logout handler
const logOut = async () => {
  try {
    await authStore.logout()
    router.replace({ name: 'home' })
  } catch (e) {
    console.error('Logout failed:', e)
  }
}
</script>

<template>
  <div class="min-vh-100 booklet-bg-cream py-5">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-6 col-md-8">
          <div class="booklet-card">
            <div class="p-5">
              <!-- Header -->
              <div class="text-center mb-5">
                <div
                  class="d-inline-flex align-items-center justify-content-center mb-3"
                  style="width: 100px; height: 100px; border-radius: 50%; background-color: var(--booklet-seaglass-light); color: var(--booklet-ocean);"
                >
                  <i class="bi bi-person fs-1"></i>
                </div>
                <h2 class="booklet-font-serif mb-2" style="font-size: 2rem; color: var(--booklet-ink);">My Profile</h2>
                <p style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">Your account information</p>
              </div>

              <!-- Loading state -->
              <div v-if="authStore.loading" class="text-center py-5">
                <div class="spinner-border" style="color: var(--booklet-ocean);" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
              </div>

              <!-- Profile Details -->
              <div v-else-if="authStore.userDetail" class="profile-details">
                <div class="row g-4">
                  <div class="col-12">
                    <label class="form-label small fw-medium" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans); text-transform: uppercase; letter-spacing: 0.5px;"
                      >Username</label
                    >
                    <p class="fs-5 mb-0" style="color: var(--booklet-ink); font-family: var(--booklet-font-sans);">{{ authStore.userDetail.username || '—' }}</p>
                  </div>

                  <div class="col-12">
                    <label class="form-label small fw-medium" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans); text-transform: uppercase; letter-spacing: 0.5px;"
                      >Full Name</label
                    >
                    <p class="fs-5 mb-0" style="color: var(--booklet-ink); font-family: var(--booklet-font-sans);">
                      {{ authStore.userDetail.first_name || '' }}
                      {{ authStore.userDetail.last_name || '' }}
                      <span
                        v-if="!authStore.userDetail.first_name && !authStore.userDetail.last_name"
                        style="color: var(--booklet-ink-light);"
                        >—</span
                      >
                    </p>
                  </div>

                  <div class="col-12">
                    <label class="form-label small fw-medium" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans); text-transform: uppercase; letter-spacing: 0.5px;"
                      >Email</label
                    >
                    <p class="fs-5 mb-0" style="color: var(--booklet-ink); font-family: var(--booklet-font-sans);">{{ authStore.userDetail.email }}</p>
                  </div>

                  <div class="col-12">
                    <label class="form-label small fw-medium" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans); text-transform: uppercase; letter-spacing: 0.5px;"
                      >Member Since</label
                    >
                    <p class="fs-5 mb-0" style="color: var(--booklet-ink); font-family: var(--booklet-font-sans);">
                      {{
                        new Date(authStore.userDetail.createdAt || Date.now()).toLocaleDateString(
                          undefined,
                          { year: 'numeric', month: 'long', day: 'numeric' }
                        )
                      }}
                    </p>
                  </div>
                </div>

                <!-- Action Buttons -->
                <hr class="my-5" style="border-color: var(--booklet-border);" />

                <div class="d-grid gap-3">
                  <router-link to="/books" class="booklet-btn booklet-btn-primary text-center text-decoration-none" style="padding: 0.875rem 1.5rem; font-size: 1.125rem;">
                    <i class="bi bi-book me-2"></i>View My Library
                  </router-link>

                  <button @click="logOut" class="btn" style="color: var(--booklet-rose); border: 1px solid var(--booklet-rose); background: transparent; font-family: var(--booklet-font-sans); padding: 0.875rem 1.5rem; font-size: 1.125rem;">
                    <i class="bi bi-box-arrow-right me-2"></i>Sign Out
                  </button>
                </div>
              </div>

              <!-- Fallback if no user data -->
              <div v-else class="text-center py-5 text-muted">
                <i class="bi bi-person-x fs-1"></i>
                <p class="mt-3">Unable to load profile information.</p>
                <button @click="authStore.getUser()" class="btn btn-outline-primary">Retry</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* BOOKLET ProfilePage Styling */
button:hover:not(:disabled) {
  filter: brightness(0.95);
  transform: translateY(-1px);
  transition: all 0.2s ease;
}
</style>

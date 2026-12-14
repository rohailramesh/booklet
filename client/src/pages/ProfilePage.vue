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
  <div class="booklet-profile-page">
    <div class="booklet-container-narrow">
      <div class="profile-container">
        <div class="profile-card">
          <!-- Header -->
          <div class="profile-header">
            <div class="profile-avatar">
              <i class="bi bi-person"></i>
            </div>
            <h1 class="profile-heading">My Profile</h1>
            <p class="profile-subtitle">Your account information</p>
          </div>

          <!-- Loading state -->
          <div v-if="authStore.loading" class="profile-loading">
            <div class="spinner-border" style="color: var(--booklet-navy);"></div>
            <p class="booklet-body mt-3">Loading profile...</p>
          </div>

          <!-- Profile Details -->
          <div v-else-if="authStore.userDetail" class="profile-content">
            <div class="profile-fields">
              <div class="profile-field">
                <label class="field-label">Username</label>
                <p class="field-value">{{ authStore.userDetail.username || '—' }}</p>
              </div>

              <div class="profile-field">
                <label class="field-label">Full Name</label>
                <p class="field-value">
                  {{ authStore.userDetail.first_name || '' }}
                  {{ authStore.userDetail.last_name || '' }}
                  <span v-if="!authStore.userDetail.first_name && !authStore.userDetail.last_name">—</span>
                </p>
              </div>

              <div class="profile-field">
                <label class="field-label">Email</label>
                <p class="field-value">{{ authStore.userDetail.email }}</p>
              </div>

<!--              <div class="profile-field">-->
<!--                <label class="field-label">Member Since</label>-->
<!--                <p class="field-value">-->
<!--                  {{ new Date(authStore.userDetail.createdAt || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) }}-->
<!--                </p>-->
<!--              </div>-->
            </div>

            <!-- Action Buttons -->
            <div class="profile-actions">
              <router-link to="/books" class="booklet-btn booklet-btn-primary booklet-btn-lg" style="width: 100%; text-decoration: none;">
                <i class="bi bi-book me-2"></i>View My Library
              </router-link>

              <button @click="logOut" class="booklet-btn booklet-btn-outline booklet-btn-lg" style="width: 100%;">
                <i class="bi bi-box-arrow-right me-2"></i>Sign Out
              </button>
            </div>
          </div>

          <!-- Fallback if no user data -->
          <div v-else class="profile-error">
            <i class="bi bi-person-x"></i>
            <p class="booklet-body">Unable to load profile information.</p>
            <button @click="authStore.getUser()" class="booklet-btn booklet-btn-secondary">Retry</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* BOOKLET Profile Page */
.booklet-profile-page {
  position: relative;
  min-height: 100vh;
  background: var(--booklet-bg-ivory);
  padding: 3rem 0 5rem;
  overflow: hidden;
}

/* Add same background as hero */
.booklet-profile-page::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600&q=80') center/cover;
  opacity: 0;
  animation: bgFadeIn 1.2s ease-out 0.2s forwards;
  z-index: 1;
}

.booklet-profile-page::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, 
    rgba(255, 255, 255, 0.82) 0%, 
    rgba(250, 247, 242, 0.85) 50%, 
    rgba(250, 247, 242, 0.88) 100%);
  z-index: 2;
}

[data-theme="dark"] .booklet-profile-page::after {
  background: linear-gradient(to bottom, 
    rgba(15, 18, 16, 0.85) 0%, 
    rgba(15, 18, 16, 0.88) 50%, 
    rgba(15, 18, 16, 0.92) 100%);
}

@keyframes bgFadeIn {
  to { opacity: 1; }
}

.booklet-profile-page > .booklet-container-narrow {
  position: relative;
  z-index: 10;
}

.profile-container {
  max-width: 640px;
  margin: 0 auto;
}

.profile-card {
  background-color: var(--booklet-surface-white);
  border-radius: var(--booklet-radius);
  padding: 3rem;
  box-shadow: var(--booklet-shadow);
  border: 1px solid var(--booklet-border);
}

.profile-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--booklet-border);
}

.profile-avatar {
  width: 100px;
  height: 100px;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--booklet-slate-bg);
  color: var(--booklet-slate);
  border-radius: 50%;
}

.profile-avatar i {
  font-size: 3rem;
}

.profile-heading {
  font-family: var(--booklet-font-serif);
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--booklet-text-dark);
  margin-bottom: 0.5rem;
  letter-spacing: -0.015em;
}

.profile-subtitle {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
  font-family: var(--booklet-font-sans);
  margin: 0;
}

.profile-loading {
  text-align: center;
  padding: 4rem 2rem;
}

.profile-content {
  animation: fadeIn 0.3s ease;
}

.profile-fields {
  margin-bottom: 2.5rem;
}

.profile-field {
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--booklet-border);
}

.profile-field:last-child {
  border-bottom: none;
}

.field-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--booklet-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
  font-family: var(--booklet-font-sans);
}

.field-value {
  font-size: 1.125rem;
  color: var(--booklet-text-dark);
  margin: 0;
  font-family: var(--booklet-font-sans);
}

.profile-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 2rem;
  border-top: 1px solid var(--booklet-border);
}

.profile-error {
  text-align: center;
  padding: 4rem 2rem;
}

.profile-error i {
  font-size: 3.5rem;
  color: var(--booklet-text-muted);
  margin-bottom: 1rem;
}

.profile-error p {
  margin-bottom: 1.5rem;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 640px) {
  .booklet-profile-page {
    padding: 2rem 0 3rem;
  }

  .profile-card {
    padding: 2rem 1.5rem;
  }

  .profile-avatar {
    width: 80px;
    height: 80px;
  }

  .profile-avatar i {
    font-size: 2.5rem;
  }
}
</style>

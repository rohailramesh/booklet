<script setup lang="ts">
import type { ILoginData } from '@/stores/types'
import { useAuthStore } from '@/stores/auth'
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const visible = ref(false)
const loading = ref(false)
const errorMessage = ref('')

const loginData = reactive<ILoginData>({
  email: '',
  password: ''
})

const submitDisabled = computed(() => {
  return !loginData.email || !loginData.password || loading.value
})

const signIn = async () => {
  errorMessage.value = ''
  loading.value = true

  try {
    await authStore.login(loginData)
    router.replace({ name: 'books' })
  } catch (err: any) {
    // Error is already user-friendly from the store
    errorMessage.value = err?.message || 'Unable to sign in. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="booklet-auth-page">
    <!-- Atmospheric background layer matching HomePage -->
    <div class="auth-background-layer">
      <div class="auth-bg-image"></div>
      <div class="auth-bg-overlay"></div>
    </div>

    <div class="auth-container">
      <div class="auth-card">

        <!-- Header -->
        <div class="auth-header">
          <h1 class="auth-title">Welcome Back</h1>
          <p class="auth-subtitle">Sign in to access your personal library</p>
        </div>

        <!-- Error -->
        <div v-if="errorMessage" class="auth-alert error">
          <i class="bi bi-exclamation-circle"></i>
          <span>{{ errorMessage }}</span>
        </div>

        <!-- Form -->
        <form @submit.prevent="signIn" class="auth-form">
          <!-- Email -->
          <div class="form-group">
            <label class="form-label">Email</label>
            <input
              v-model="loginData.email"
              type="email"
              class="form-input"
              placeholder="your@email.com"
              required
            />
          </div>

          <!-- Password -->
          <div class="form-group">
            <label class="form-label">Password</label>
            <div class="password-input">
              <input
                v-model="loginData.password"
                :type="visible ? 'text' : 'password'"
                class="form-input"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                class="password-toggle"
                @click="visible = !visible"
                aria-label="Toggle password visibility"
              >
                <i :class="visible ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
              </button>
            </div>
          </div>

          <!-- Submit -->
          <button 
            type="submit" 
            class="auth-submit-btn"
            :disabled="submitDisabled"
          >
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            <span class="button-text">{{ loading ? 'Signing in...' : 'Sign In' }}</span>
            <span v-if="!loading" class="button-arrow">→</span>
          </button>

          <p class="persist-note">You'll stay signed in on this device for up to 30 days.</p>
        </form>

        <!-- Footer -->
        <div class="auth-footer">
          <span>Don't have an account?</span>
          <router-link to="/signup" class="auth-link">Create account</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   BOOKLET AUTH PAGES - MATCHING HOMEPAGE THEME
   ========================================== */

.booklet-auth-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--booklet-bg-ivory);
  padding: 2rem;
  overflow: hidden;
}

/* Atmospheric background layer - matching HomePage */
.auth-background-layer {
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0;
  animation: bgFadeIn 1.2s ease-out 0.2s forwards;
}

@keyframes bgFadeIn {
  to { opacity: 1; }
}

.auth-bg-image {
  position: absolute;
  inset: 0;
  background: 
    url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600&q=80') center/cover;
}

.auth-bg-overlay {
  position: absolute;
  inset: 0;
  background: 
    linear-gradient(135deg, rgba(250, 247, 242, 0.92) 0%, rgba(245, 241, 232, 0.88) 50%, rgba(250, 247, 242, 0.90) 100%);
}

[data-theme="dark"] .auth-bg-overlay {
  background: 
    linear-gradient(135deg, rgba(15, 18, 16, 0.85) 0%, rgba(15, 18, 16, 0.88) 50%, rgba(15, 18, 16, 0.92) 100%);
}

/* Container */
.auth-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 480px;
  animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: 0.3s;
  opacity: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Auth Card - Glassmorphism matching HomePage hero */
.auth-card {
  position: relative;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 
    0 8px 32px rgba(42, 45, 46, 0.08),
    0 2px 8px rgba(42, 45, 46, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.8);
}

[data-theme="dark"] .auth-card {
  background: rgba(30, 32, 30, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 2px 8px rgba(0, 0, 0, 0.2);
}

/* Brand Header */
.auth-brand {
  text-align: center;
  margin-bottom: 2rem;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--booklet-font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  text-decoration: none;
  letter-spacing: 0.05em;
  transition: color 0.2s ease;
}

.brand-link i {
  font-size: 1.75rem;
  color: var(--booklet-green);
}

.brand-link:hover {
  color: var(--booklet-green);
}

/* Header */
.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-title {
  font-family: var(--booklet-font-serif);
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--booklet-text-dark);
  margin-bottom: 0.5rem;
  letter-spacing: -0.015em;
}

.auth-subtitle {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
}

/* Alert */
.auth-alert {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-radius: var(--booklet-radius-sm);
  margin-bottom: 1.5rem;
  font-size: 0.9375rem;
}

.auth-alert.error {
  background-color: rgba(183, 123, 106, 0.1);
  color: var(--booklet-earth-terracotta);
  border: 1px solid rgba(183, 123, 106, 0.3);
}

.auth-alert i {
  font-size: 1.125rem;
  flex-shrink: 0;
}

/* Form */
.auth-form {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  font-family: var(--booklet-font-sans);
  font-size: 0.9375rem;
}

.form-input {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid var(--booklet-border);
  border-radius: var(--booklet-radius-sm);
  font-size: 1rem;
  font-family: var(--booklet-font-sans);
  transition: all 0.2s ease;
  background-color: rgba(255, 255, 255, 0.8);
  color: var(--booklet-text-dark);
}

.form-input:focus {
  outline: none;
  border-color: var(--booklet-green);
  box-shadow: 0 0 0 3px rgba(92, 116, 87, 0.1);
  background-color: white;
}

[data-theme="dark"] .form-input {
  background-color: rgba(30, 32, 30, 0.6);
  border-color: var(--booklet-border);
}

[data-theme="dark"] .form-input:focus {
  background-color: var(--booklet-surface-white);
}

.form-input::placeholder {
  color: var(--booklet-text-light);
}

.password-input {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: var(--booklet-text-muted);
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
}

.password-toggle:hover {
  color: var(--booklet-green);
}

.password-toggle i {
  font-size: 1.125rem;
}

/* Submit Button - matching HomePage CTA style */
.auth-submit-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 2rem;
  background: var(--booklet-forest);
  color: white;
  border: none;
  border-radius: 4px;
  font-family: var(--booklet-font-sans);
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(45, 62, 43, 0.15);
}

.auth-submit-btn:hover:not(:disabled) {
  background: var(--booklet-charcoal);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(45, 62, 43, 0.2);
}

.auth-submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.button-arrow {
  font-size: 1.25rem;
  transition: transform 0.25s ease;
}

.auth-submit-btn:hover:not(:disabled) .button-arrow {
  transform: translateX(3px);
}

.persist-note {
  margin-top: 1rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--booklet-text-muted);
  line-height: 1.5;
}

/* Footer */
.auth-footer {
  padding-top: 1.5rem;
  border-top: 1px solid var(--booklet-border);
  text-align: center;
  font-size: 0.9375rem;
  color: var(--booklet-text-body);
}

.auth-footer span {
  margin-right: 0.375rem;
}

.auth-link {
  color: var(--booklet-green);
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

.auth-link:hover {
  color: var(--booklet-forest);
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 640px) {
  .auth-card {
    padding: 2rem 1.5rem;
  }

  .booklet-auth-page {
    padding: 1rem;
  }

  .auth-title {
    font-size: 1.75rem;
  }
}
</style>

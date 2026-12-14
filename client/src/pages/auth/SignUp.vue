<script setup lang="ts">
import type { IRegisterData } from '@/stores/types'
import { useAuthStore } from '@/stores/auth'
import { computed, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const registerData = reactive<IRegisterData>({
  username: '',
  email: '',
  first_name: '',
  last_name: '',
  password: '',
  password_confirm: ''
})
const passwordVisible = ref(false)
const passwordConfirmVisible = ref(false)
const errorMessage = ref<string>('')
const successMessage = ref<string>('')
const isRegistering = ref(false)
const showSuccess = ref(false)

const authStore = useAuthStore()
const router = useRouter()

const submitDisable = computed(() => {
  return (
    isRegistering.value ||
    !registerData.username ||
    !registerData.email ||
    !registerData.first_name ||
    !registerData.last_name ||
    !registerData.password ||
    !registerData.password_confirm ||
    registerData.password !== registerData.password_confirm
  )
})

async function signUp() {
  errorMessage.value = ''
  successMessage.value = ''
  isRegistering.value = true

  try {
    await authStore.register(registerData)

    // Show success state
    showSuccess.value = true
    successMessage.value = `Welcome, ${registerData.first_name || registerData.username}!`

    // Auto-redirect after 4 seconds
    setTimeout(() => {
      router.replace({ name: 'signin' })
    }, 4000)
  } catch (err: any) {
    // Error is already user-friendly from the store
    errorMessage.value = err?.message || 'Unable to create account. Please try again.'
  } finally {
    isRegistering.value = false
  }
}

// Optional: Clear success if user navigates away early
watch(showSuccess, (newVal) => {
  if (!newVal) {
    successMessage.value = ''
  }
})
</script>

<template>
  <div class="booklet-auth-page">
    <!-- Atmospheric background layer matching HomePage -->
    <div class="auth-background-layer">
      <div class="auth-bg-image"></div>
      <div class="auth-bg-overlay"></div>
    </div>

    <div class="auth-container" style="max-width: 600px;">
      <div class="auth-card">
        <!-- Success State -->
        <div v-if="showSuccess" class="success-state">
          <div class="success-icon">
            <i class="bi bi-check-circle-fill"></i>
          </div>
          <h2 class="success-title">Welcome to BOOKLET!</h2>
          <p class="success-message">{{ successMessage }}</p>
          <p class="success-text">You can now sign in with your credentials.</p>
          <div class="redirect-notice">
            <div class="spinner-border spinner-border-sm me-2" style="color: var(--booklet-green);"></div>
            <span>Redirecting to sign in page...</span>
          </div>
          <router-link to="/signin" class="auth-submit-btn">
            <span class="button-text">Sign In Now</span>
            <span class="button-arrow">→</span>
          </router-link>
        </div>

        <!-- Registration Form -->
        <div v-else>
          <!-- Header -->
          <div class="auth-header">
            <h1 class="auth-title">Create Your Account</h1>
            <p class="auth-subtitle">Start building your personal library today</p>
          </div>

          <!-- Error -->
          <div v-if="errorMessage" class="auth-alert error">
            <i class="bi bi-exclamation-circle"></i>
            <span>{{ errorMessage }}</span>
          </div>

          <!-- Form -->
          <form @submit.prevent="signUp" class="auth-form signup-form">
            <!-- Username -->
            <div class="form-group">
              <label class="form-label">Username</label>
              <input
                v-model="registerData.username"
                type="text"
                class="form-input"
                placeholder="Choose a username"
                required
                :disabled="isRegistering"
              />
            </div>

            <!-- First Name + Last Name -->
            <div class="row">
              <div class="form-group">
                <label class="form-label">First Name</label>
                <input
                  v-model="registerData.first_name"
                  type="text"
                  class="form-input"
                  placeholder="First name"
                  required
                  :disabled="isRegistering"
                />
              </div>
              <div class="form-group">
                <label class="form-label">Last Name</label>
                <input
                  v-model="registerData.last_name"
                  type="text"
                  class="form-input"
                  placeholder="Last name"
                  required
                  :disabled="isRegistering"
                />
              </div>
            </div>

            <!-- Email -->
            <div class="form-group">
              <label class="form-label">Email</label>
              <input
                v-model="registerData.email"
                type="email"
                class="form-input"
                placeholder="your@email.com"
                required
                :disabled="isRegistering"
              />
            </div>

            <!-- Password + Confirm -->
            <div class="row">
              <div class="form-group">
                <label class="form-label">Password</label>
                <div class="password-input">
                  <input
                    v-model="registerData.password"
                    :type="passwordVisible ? 'text' : 'password'"
                    class="form-input"
                    placeholder="Create password"
                    required
                    :disabled="isRegistering"
                  />
                  <button
                    type="button"
                    class="password-toggle"
                    @click="passwordVisible = !passwordVisible"
                    aria-label="Toggle password visibility"
                  >
                    <i :class="passwordVisible ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                  </button>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Confirm Password</label>
                <div class="password-input">
                  <input
                    v-model="registerData.password_confirm"
                    :type="passwordConfirmVisible ? 'text' : 'password'"
                    class="form-input"
                    placeholder="Confirm password"
                    required
                    :disabled="isRegistering"
                  />
                  <button
                    type="button"
                    class="password-toggle"
                    @click="passwordConfirmVisible = !passwordConfirmVisible"
                    aria-label="Toggle password visibility"
                  >
                    <i :class="passwordConfirmVisible ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                  </button>
                </div>
              </div>
            </div>

            <!-- Submit Button -->
            <button 
              type="submit" 
              class="auth-submit-btn"
              :disabled="submitDisable"
            >
              <span v-if="isRegistering" class="spinner-border spinner-border-sm me-2"></span>
              <span class="button-text">{{ isRegistering ? 'Creating Account...' : 'Create Account' }}</span>
              <span v-if="!isRegistering" class="button-arrow">→</span>
            </button>
          </form>

          <!-- Footer -->
          <div class="auth-footer">
            <span>Already have an account?</span>
            <router-link to="/signin" class="auth-link">Sign in</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ==========================================
   BOOKLET SIGNUP PAGE - MATCHING HOMEPAGE THEME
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
  max-width: 600px;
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
  text-decoration: none;
}

.auth-submit-btn:hover:not(:disabled) {
  background: var(--booklet-charcoal);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(45, 62, 43, 0.2);
  color: white;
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

/* SignUp Specific */
.signup-form .form-group {
  margin-bottom: 1.25rem;
}

.signup-form .row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 0;
}

/* Success State */
.success-state {
  text-align: center;
  padding: 3rem 1rem;
}

.success-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(92, 116, 87, 0.1);
  border-radius: 50%;
  color: var(--booklet-green);
  animation: scaleIn 0.5s ease-out;
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.success-icon i {
  font-size: 3.5rem;
}

.success-title {
  font-family: var(--booklet-font-serif);
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--booklet-text-dark);
  margin-bottom: 1rem;
  letter-spacing: -0.015em;
}

.success-message {
  font-size: 1.125rem;
  line-height: 1.6;
  margin-bottom: 0.5rem;
  color: var(--booklet-text-dark);
}

.success-text {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
  margin-bottom: 1.5rem;
}

.redirect-notice {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin: 1.5rem 0;
  color: var(--booklet-text-muted);
  font-size: 0.9375rem;
}

/* Responsive */
@media (max-width: 640px) {
  .auth-card {
    padding: 2rem 1.5rem;
  }

  .booklet-auth-page {
    padding: 1rem;
  }

  .signup-form .row {
    grid-template-columns: 1fr;
  }
}
</style>

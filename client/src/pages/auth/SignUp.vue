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
    errorMessage.value = err?.message || 'Registration failed. Please try again.'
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
    <div class="auth-container" style="max-width: 600px;">
      <div class="auth-card">
        <!-- Success State -->
        <div v-if="showSuccess" class="success-state">
          <div class="success-icon">
            <i class="bi bi-check-circle-fill"></i>
          </div>
          <h2 class="booklet-heading-md">Welcome to BOOKLET!</h2>
          <p class="booklet-body-lg success-message">{{ successMessage }}</p>
          <p class="booklet-body">You can now sign in with your credentials.</p>
          <div class="redirect-notice">
            <div class="spinner-border spinner-border-sm me-2" style="color: var(--booklet-navy);"></div>
            <span>Redirecting to sign in page...</span>
          </div>
          <router-link to="/signin" class="booklet-btn booklet-btn-primary booklet-btn-lg">
            Sign In Now <i class="bi bi-arrow-right ms-2"></i>
          </router-link>
        </div>

        <!-- Registration Form -->
        <div v-else>
          <!-- Header -->
          <div class="auth-header">
            <h1 class="booklet-heading-md">Create Your Account</h1>
            <p class="booklet-body">Start building your personal library today</p>
          </div>

          <!-- Error -->
          <div v-if="errorMessage" class="auth-alert error">
            {{ errorMessage }}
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
              class="booklet-btn booklet-btn-primary booklet-btn-lg"
              style="width: 100%;"
              :disabled="submitDisable"
            >
              <span v-if="isRegistering" class="spinner-border spinner-border-sm me-2"></span>
              {{ isRegistering ? 'Creating Account...' : 'Create Account' }}
            </button>
          </form>

          <!-- Footer -->
          <div class="auth-footer">
            <span>Already have an account?</span>
            <router-link to="/signin">Sign in</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* BOOKLET SignUp Page - Inherits from auth styles */

/* Auth Page Layout (copied from SignIn) */
.booklet-auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--booklet-bg-outer);
  padding: 2rem;
}

.auth-container {
  width: 100%;
  max-width: 600px;
}

.auth-card {
  background-color: var(--booklet-surface-white);
  border-radius: var(--booklet-radius);
  padding: 3rem;
  box-shadow: var(--booklet-shadow);
  border: 1px solid var(--booklet-border);
}

.auth-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.auth-header h1 {
  margin-bottom: 0.5rem;
}

.auth-alert {
  padding: 1rem;
  border-radius: var(--booklet-radius-sm);
  margin-bottom: 1.5rem;
  font-size: 0.9375rem;
}

.auth-alert.error {
  background-color: rgba(229, 115, 115, 0.1);
  color: var(--booklet-accent-red);
  border: 1px solid rgba(229, 115, 115, 0.3);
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
  background-color: var(--booklet-surface-white);
  color: var(--booklet-text-dark);
}

.form-input:focus {
  outline: none;
  border-color: var(--booklet-navy);
  box-shadow: 0 0 0 3px rgba(30, 58, 95, 0.1);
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
  color: var(--booklet-text-dark);
}

.password-toggle i {
  font-size: 1.125rem;
}

.auth-footer {
  padding-top: 1.5rem;
  border-top: 1px solid var(--booklet-border);
  text-align: center;
  font-size: 0.9375rem;
  color: var(--booklet-text-body);
}

.auth-footer a {
  color: var(--booklet-navy);
  font-weight: 500;
  text-decoration: none;
  margin-left: 0.375rem;
  transition: color 0.2s ease;
}

.auth-footer a:hover {
  color: var(--booklet-navy-hover);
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
  background-color: rgba(72, 187, 120, 0.1);
  border-radius: 50%;
  color: var(--booklet-accent-green);
}

.success-icon i {
  font-size: 3.5rem;
}

.success-state h2 {
  margin-bottom: 1rem;
}

.success-message {
  margin-bottom: 1rem;
  color: var(--booklet-text-dark);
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

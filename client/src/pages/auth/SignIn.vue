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
    errorMessage.value = err?.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="booklet-auth-page">
    <div class="auth-container">
      <div class="auth-card">
        <!-- Header -->
        <div class="auth-header">
          <h1 class="booklet-heading-md">Welcome Back</h1>
          <p class="booklet-body">Sign in to access your library</p>
        </div>

        <!-- Error -->
        <div
          v-if="errorMessage"
          class="alert alert-danger alert-dismissible fade show"
          role="alert"
        >
          {{ errorMessage }}
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="alert"
            aria-label="Close"
          ></button>
        </div>

        <!-- Form -->
        <form @submit.prevent="signIn">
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
          <button type="submit" class="booklet-btn booklet-btn-primary booklet-btn-lg" style="width: 100%;" :disabled="submitDisabled">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            Sign In
          </button>

          <p class="persist-note">You'll stay signed in on this device for up to 30 days.</p>
        </form>

        <!-- Footer -->
        <div class="auth-footer">
          <span>Don't have an account?</span>
          <router-link to="/signup">Sign up</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* BOOKLET Auth Pages */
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
  max-width: 460px;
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

.persist-note {
  margin-top: 1rem;
  text-align: center;
  font-size: 0.875rem;
  color: var(--booklet-text-muted);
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

/* Responsive */
@media (max-width: 640px) {
  .auth-card {
    padding: 2rem 1.5rem;
  }

  .booklet-auth-page {
    padding: 1rem;
  }
}
</style>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

// Form state
const name = ref('')
const email = ref('')
const feedbackType = ref('feedback')
const message = ref('')

// Pre-fill name and email if user is logged in
onMounted(() => {
  if (authStore.isAuthenticated && authStore.userDetail) {
    name.value = `${authStore.userDetail.first_name || ''} ${authStore.userDetail.last_name || ''}`.trim() || authStore.userDetail.username || ''
    email.value = authStore.userDetail.email || ''
  }
})
</script>

<template>
  <div class="feedback-form-container">
    <div class="feedback-header">
      <h3 class="feedback-title">We'd love to hear from you</h3>
      <p class="feedback-subtitle">
        Share your feedback, report an issue, or suggest a feature.
      </p>
    </div>

    <!-- Form -->
    <form 
      action="https://formsubmit.co/rohailramesh@hotmail.com" 
      method="POST"
      class="feedback-form"
    >
      <!-- FormSubmit Configuration -->
      <input type="hidden" name="_subject" value="BOOKLET Feedback">
      <input type="hidden" name="_captcha" value="false">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_next" value="https://booklet.com/feedback-thank-you">
      
      <div class="form-row">
        <!-- Name Field -->
        <div class="form-group">
          <label for="feedback-name" class="form-label">Name</label>
          <input
            id="feedback-name"
            v-model="name"
            type="text"
            name="name"
            class="form-input"
            placeholder="Your name"
            required
          />
        </div>

        <!-- Email Field -->
        <div class="form-group">
          <label for="feedback-email" class="form-label">Email</label>
          <input
            id="feedback-email"
            v-model="email"
            type="email"
            name="email"
            class="form-input"
            placeholder="your@email.com"
            required
          />
        </div>
      </div>

      <!-- Feedback Type -->
      <div class="form-group">
        <label for="feedback-type" class="form-label">Type</label>
        <select
          id="feedback-type"
          v-model="feedbackType"
          name="type"
          class="form-select"
        >
          <option value="feedback">General Feedback</option>
          <option value="bug">Bug Report</option>
          <option value="feature">Feature Request</option>
          <option value="question">Question</option>
        </select>
      </div>

      <!-- Message Field -->
      <div class="form-group">
        <label for="feedback-message" class="form-label">Message</label>
        <textarea
          id="feedback-message"
          v-model="message"
          name="message"
          class="form-textarea"
          rows="4"
          placeholder="Tell us what's on your mind..."
          required
        ></textarea>
      </div>

      <!-- Submit Button -->
      <button 
        type="submit" 
        class="feedback-submit-btn"
      >
        <span>Send Message</span>
        <i class="bi bi-send ms-2"></i>
      </button>
    </form>
    
    <p class="feedback-note">
      <i class="bi bi-info-circle me-1"></i>
      You'll be redirected to a confirmation page after submitting.
    </p>
  </div>
</template>

<style scoped>
/* ==========================================
   BOOKLET FEEDBACK FORM
   ========================================== */

.feedback-form-container {
  background: var(--booklet-surface-white);
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius);
  padding: 2.5rem;
  box-shadow: var(--booklet-shadow);
  max-width: 640px;
  margin: 0 auto;
}

.feedback-header {
  text-align: center;
  margin-bottom: 2rem;
}

.feedback-title {
  font-family: var(--booklet-font-serif);
  font-size: 1.75rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.feedback-subtitle {
  font-size: 1rem;
  color: var(--booklet-text-body);
  margin: 0;
  line-height: 1.6;
}

/* Success & Error Messages */
.feedback-success,
.feedback-error {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem;
  border-radius: var(--booklet-radius-sm);
  margin-bottom: 1.5rem;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.feedback-success {
  background-color: rgba(92, 116, 87, 0.1);
  color: var(--booklet-green);
  border: 1px solid rgba(92, 116, 87, 0.3);
}

.feedback-success i {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.feedback-success p {
  margin: 0;
  font-weight: 500;
}

.feedback-error {
  background-color: rgba(183, 123, 106, 0.1);
  color: var(--booklet-earth-terracotta);
  border: 1px solid rgba(183, 123, 106, 0.3);
}

.feedback-error i {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.feedback-error p {
  margin: 0;
  font-weight: 500;
}

/* Form Styles */
.feedback-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  margin-bottom: 0.5rem;
  font-family: var(--booklet-font-sans);
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid var(--booklet-border);
  border-radius: var(--booklet-radius-sm);
  font-size: 1rem;
  font-family: var(--booklet-font-sans);
  color: var(--booklet-text-dark);
  background-color: var(--booklet-bg-page);
  transition: all 0.2s ease;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--booklet-green);
  box-shadow: 0 0 0 3px rgba(92, 116, 87, 0.1);
  background-color: var(--booklet-surface-white);
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: var(--booklet-text-light);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.form-select {
  cursor: pointer;
}

/* Submit Button */
.feedback-submit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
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

.feedback-submit-btn:hover:not(:disabled) {
  background: var(--booklet-charcoal);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(45, 62, 43, 0.2);
}

.feedback-submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

[data-theme="dark"] .feedback-submit-btn {
  background: var(--booklet-green);
  color: var(--booklet-bg-ivory);
}

[data-theme="dark"] .feedback-submit-btn:hover:not(:disabled) {
  background: var(--booklet-green-light);
}

/* Feedback Note */
.feedback-note {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--booklet-border);
  text-align: center;
  font-size: 0.875rem;
  color: var(--booklet-text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
}

.feedback-note i {
  font-size: 0.875rem;
}

/* Responsive */
@media (max-width: 640px) {
  .feedback-form-container {
    padding: 2rem 1.5rem;
  }

  .feedback-title {
    font-size: 1.5rem;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .feedback-submit-btn {
    width: 100%;
  }
}
</style>

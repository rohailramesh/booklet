<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

// Floating elements count
const floatingBooks = ref(15)

// Trigger entrance animations
onMounted(() => {
  document.querySelectorAll('.stagger-fade').forEach((el, index) => {
    setTimeout(() => el.classList.add('visible'), index * 200)
  })
})
</script>

<template>
  <div class="booklet-home-page">
    <!-- Hero Section -->
    <section class="booklet-hero">
      <div class="hero-background">
        <div class="hero-pattern"></div>
        <div class="floating-books">
          <div class="floating-book" v-for="i in 8" :key="i" :style="{ '--delay': i * 0.5 + 's', '--x': Math.random() * 100 + '%' }">📚</div>
        </div>
      </div>
      
      <div class="booklet-container">
        <div class="hero-content-wrapper">

          
          <h1 class="hero-title">
            See It.<br/>
            Scan It.<br/>
            <span class="gradient-text">Save It.</span>
          </h1>
          
          <h1>
            That is BOOKLET for you!
          </h1>
          <p class="hero-subtitle-large">
            Turn bookshop browsing into a curated collection. One scan, zero effort.
          </p>



          <div class="hero-cta">
            <router-link
              v-if="!authStore.isAuthenticated"
              to="/signup"
              class="booklet-btn booklet-btn-primary booklet-btn-lg hero-btn-primary"
            >
              <i class="bi bi-stars me-2"></i>Start Free - No Credit Card
            </router-link>
            <router-link
              v-else
              to="/books/add"
              class="booklet-btn booklet-btn-primary booklet-btn-lg hero-btn-primary"
            >
              <i class="bi bi-upc-scan me-2"></i>Scan Your First Book
            </router-link>
          </div>

          <div class="hero-trust">
            <span class="trust-text">Join readers building smarter libraries</span>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works - Visual Flow -->
    <section class="booklet-how-it-works">
      <div class="booklet-container">
        <div class="section-header-centered">
          <h2 class="booklet-heading-xl">How It Works</h2>
          <p class="booklet-body-lg">From browsing to building your collection in seconds</p>
        </div>

        <div class="workflow-timeline">
          <div class="workflow-step">
            <div class="step-visual">
              <div class="step-circle pulse-animation">
                <i class="bi bi-shop"></i>
              </div>
              <div class="step-line"></div>
            </div>
            <div class="step-content">
              <div class="step-badge">Step 1</div>
              <h3 class="step-title">You're Browsing</h3>
              <p class="step-description">
                You're in Waterstones, Foyles, or your local bookshop. A book spine catches your eye. You pull it out—looks interesting, but do you buy it now?
              </p>
            </div>
          </div>

          <div class="workflow-step">
            <div class="step-visual">
              <div class="step-circle pulse-animation" style="animation-delay: 0.3s;">
                <i class="bi bi-phone"></i>
              </div>
              <div class="step-line"></div>
            </div>
            <div class="step-content">
              <div class="step-badge">Step 2</div>
              <h3 class="step-title">Quick Scan</h3>
              <p class="step-description">
                Pull out your phone. Open BOOKLET. Point camera at the barcode. <strong>Beep.</strong> Done. Title, author, cover—all captured in 2 seconds.
              </p>
            </div>
          </div>

          <div class="workflow-step">
            <div class="step-visual">
              <div class="step-circle pulse-animation" style="animation-delay: 0.6s;">
                <i class="bi bi-check2-circle"></i>
              </div>
            </div>
            <div class="step-content">
              <div class="step-badge">Step 3</div>
              <h3 class="step-title">Never Forget</h3>
              <p class="step-description">
                Book saved. Continue browsing guilt-free. Later, at home, check your library. Buy online, reserve at library, or add to wishlist. You decide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Demo Video/Screenshot Section -->
    <section class="booklet-demo">
      <div class="booklet-container">
        <div class="demo-layout">
          <div class="demo-visual">
            <div class="phone-mockup">
              <div class="phone-screen">
                <div class="scan-animation">
                  <div class="scanner-line"></div>
                  <div class="barcode">
                    <div class="barcode-line"></div>
                    <div class="barcode-line"></div>
                    <div class="barcode-line"></div>
                    <div class="barcode-line"></div>
                    <div class="barcode-line"></div>
                  </div>
                </div>
                <div class="scan-success">
                  <i class="bi bi-check-circle-fill"></i>
                  <p>Book Added!</p>
                </div>
              </div>
            </div>
          </div>
          <div class="demo-content">
            <h2 class="booklet-heading-lg">See It In Action</h2>
            <ul class="feature-checklist">
              <li><i class="bi bi-check-circle-fill"></i> Scan any ISBN-13 barcode</li>
              <li><i class="bi bi-check-circle-fill"></i> Book details load instantly</li>
              <li><i class="bi bi-check-circle-fill"></i> Beautiful cover images</li>
              <li><i class="bi bi-check-circle-fill"></i> Mark as "To Read" or "Read"</li>
              <li><i class="bi bi-check-circle-fill"></i> Access anywhere, any device</li>
              <li><i class="bi bi-check-circle-fill"></i> Export your list anytime</li>
            </ul>
            <router-link
              v-if="!authStore.isAuthenticated"
              to="/signup"
              class="booklet-btn booklet-btn-primary booklet-btn-lg"
            >
              Try It Free Now
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="booklet-final-cta">
      <div class="booklet-container">
        <div class="final-cta-content">
          <div class="cta-icon">
            <i class="bi bi-bookmark-star-fill"></i>
          </div>
          <h2 class="booklet-heading-xl">Start Your Digital Library Today</h2>
          <p class="booklet-body-lg">Free forever. No credit card required. Unlimited books.</p>
          <router-link
            v-if="!authStore.isAuthenticated"
            to="/signup"
            class="booklet-btn booklet-btn-primary booklet-btn-lg cta-btn-large"
          >
            <i class="bi bi-stars me-2"></i>Get Started Free
          </router-link>
          <router-link
            v-else
            to="/books/add"
            class="booklet-btn booklet-btn-primary booklet-btn-lg cta-btn-large"
          >
            <i class="bi bi-upc-scan me-2"></i>Scan Your First Book
          </router-link>
          <p class="cta-subtext">Join thousands of readers already organizing their discoveries</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* BOOKLET Home Page - Dynamic & Impactful */
.booklet-home-page {
  min-height: 100vh;
  background-color: var(--booklet-bg-outer);
  overflow-x: hidden;
}

/* Hero Section - Full Impact */
.booklet-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #1a2332 0%, #2a3f5f 50%, #1e3a5f 100%);
  color: white;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  inset: 0;
  opacity: 0.4;
}

.hero-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 20% 50%, rgba(66, 153, 225, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(72, 187, 120, 0.1) 0%, transparent 50%);
}

.floating-books {
  position: absolute;
  inset: 0;
}

.floating-book {
  position: absolute;
  font-size: 2rem;
  opacity: 0.1;
  left: var(--x);
  animation: float 15s infinite ease-in-out;
  animation-delay: var(--delay);
}

@keyframes float {
  0%, 100% { transform: translateY(100vh) rotate(0deg); }
  50% { transform: translateY(-20vh) rotate(180deg); }
}

.hero-content-wrapper {
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  background: rgba(66, 153, 225, 0.2);
  border: 1px solid rgba(66, 153, 225, 0.3);
  border-radius: 100px;
  color: #93c5fd;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
}

.hero-title {
  font-family: var(--booklet-font-serif);
  font-size: 5rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  letter-spacing: -0.03em;
}

.gradient-text {
  background: linear-gradient(135deg, #60a5fa 0%, #34d399 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle-large {
  font-size: 1.5rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 3rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.hero-stats {
  display: flex;
  gap: 3rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
}

.stat-icon {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.stat-text {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
}

.hero-cta {
  margin-bottom: 2rem;
}

.hero-btn-primary {
  font-size: 1.25rem;
  padding: 1.25rem 3rem;
  box-shadow: 0 10px 40px rgba(66, 153, 225, 0.3);
  transition: all 0.3s ease;
}

.hero-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 50px rgba(66, 153, 225, 0.4);
}

.hero-trust {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.trust-text {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.6);
}

.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.visual-card {
  background-color: var(--booklet-surface-white);
  border-radius: var(--booklet-radius-lg);
  padding: 4rem 3rem;
  box-shadow: var(--booklet-shadow-lg);
  border: 1px solid var(--booklet-border);
  text-align: center;
  max-width: 400px;
}

.visual-stack {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
}

.book-spine {
  width: 60px;
  height: 220px;
  background: linear-gradient(135deg, var(--booklet-navy) 0%, var(--booklet-slate) 100%);
  border-radius: 8px;
  box-shadow: var(--booklet-shadow-md);
  position: relative;
  transform-origin: bottom;
  animation: bookFloat 3s ease-in-out infinite;
}

.book-spine:nth-child(1) {
  animation-delay: 0s;
  background: linear-gradient(135deg, #2A4A6E 0%, #4A5F7F 100%);
}

.book-spine:nth-child(2) {
  animation-delay: 0.3s;
  background: linear-gradient(135deg, var(--booklet-accent-blue) 0%, #5BA3D0 100%);
  height: 200px;
}

.book-spine:nth-child(3) {
  animation-delay: 0.6s;
  background: linear-gradient(135deg, var(--booklet-slate) 0%, #97A7BD 100%);
  height: 240px;
}

@keyframes bookFloat {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-8px) rotate(1deg);
  }
}

.visual-quote {
  font-family: var(--booklet-font-serif);
  font-size: 1.375rem;
  font-style: italic;
  color: var(--booklet-text-body);
  line-height: 1.6;
  margin: 0;
}

/* How It Works - Timeline */
.booklet-how-it-works {
  background-color: var(--booklet-surface-white);
  padding: 6rem 0;
}

.section-header-centered {
  text-align: center;
  margin-bottom: 5rem;
}

.section-header-centered h2 {
  margin-bottom: 1rem;
}

.workflow-timeline {
  max-width: 900px;
  margin: 0 auto;
}

.workflow-step {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 3rem;
  margin-bottom: 4rem;
  position: relative;
}

.workflow-step:last-child {
  margin-bottom: 0;
}

.step-visual {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-circle {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--booklet-navy) 0%, var(--booklet-accent-blue) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2.5rem;
  box-shadow: 0 10px 30px rgba(30, 58, 95, 0.2);
  position: relative;
  z-index: 2;
}

.pulse-animation {
  animation: pulse-ring 2s infinite;
}

@keyframes pulse-ring {
  0% {
    box-shadow: 0 0 0 0 rgba(66, 153, 225, 0.4);
  }
  70% {
    box-shadow: 0 0 0 20px rgba(66, 153, 225, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(66, 153, 225, 0);
  }
}

.step-line {
  width: 3px;
  flex: 1;
  background: linear-gradient(to bottom, var(--booklet-accent-blue), transparent);
  margin-top: 1rem;
}

.step-content {
  padding-top: 1rem;
}

.step-badge {
  display: inline-block;
  padding: 0.375rem 1rem;
  background-color: var(--booklet-slate-bg);
  color: var(--booklet-navy);
  border-radius: 100px;
  font-size: 0.8125rem;
  font-weight: 600;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.step-title {
  font-family: var(--booklet-font-serif);
  font-size: 2rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  margin-bottom: 1rem;
}

.step-description {
  font-size: 1.125rem;
  line-height: 1.7;
  color: var(--booklet-text-body);
}

.feature-card {
  text-align: center;
  padding: 2rem 1.5rem;
}

/* Demo Section */
.booklet-demo {
  background-color: var(--booklet-bg-page);
  padding: 6rem 0;
}

.demo-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}

.phone-mockup {
  width: 300px;
  height: 600px;
  background: #1f2937;
  border-radius: 40px;
  padding: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  position: relative;
  margin: 0 auto;
}

.phone-screen {
  width: 100%;
  height: 100%;
  background: white;
  border-radius: 32px;
  overflow: hidden;
  position: relative;
}

.scan-animation {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e3a5f 0%, #2a4a6e 100%);
}

.scanner-line {
  position: absolute;
  width: 80%;
  height: 3px;
  background: linear-gradient(90deg, transparent, #60a5fa, transparent);
  animation: scan 2s infinite;
}

@keyframes scan {
  0%, 100% { top: 20%; opacity: 0; }
  50% { top: 50%; opacity: 1; }
}

.barcode {
  display: flex;
  gap: 8px;
  padding: 2rem;
  background: white;
  border-radius: 12px;
}

.barcode-line {
  width: 4px;
  height: 80px;
  background: #1f2937;
}

.barcode-line:nth-child(even) {
  width: 8px;
}

.scan-success {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(72, 187, 120, 0.95);
  color: white;
  padding: 1rem 2rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 600;
  animation: slideUp 0.5s ease 2.5s both;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

.scan-success i {
  font-size: 1.5rem;
}

.demo-content h2 {
  margin-bottom: 2rem;
}

.feature-checklist {
  list-style: none;
  padding: 0;
  margin: 0 0 2.5rem 0;
}

.feature-checklist li {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
}

.feature-checklist i {
  color: var(--booklet-accent-green);
  font-size: 1.5rem;
  flex-shrink: 0;
  margin-top: 0.125rem;
}

/* Final CTA Section */
.booklet-final-cta {
  background: linear-gradient(135deg, #1e3a5f 0%, #2a4a6e 100%);
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
}

.booklet-final-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(66, 153, 225, 0.1) 0%, transparent 70%);
}

.final-cta-content {
  position: relative;
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
  color: white;
}

.cta-icon {
  font-size: 4rem;
  color: #60a5fa;
  margin-bottom: 2rem;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.final-cta-content h2 {
  color: white;
  margin-bottom: 1rem;
}

.final-cta-content .booklet-body-lg {
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2.5rem;
}

.cta-btn-large {
  font-size: 1.25rem;
  padding: 1.25rem 3rem;
  background-color: white;
  color: var(--booklet-navy);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.cta-btn-large:hover {
  background-color: #f0f9ff;
  color: var(--booklet-navy);
  transform: translateY(-2px);
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.3);
}

.cta-subtext {
  margin-top: 1.5rem;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9375rem;
}

/* Responsive */
@media (max-width: 992px) {
  .hero-title {
    font-size: 3.5rem;
  }

  .workflow-step {
    grid-template-columns: 100px 1fr;
    gap: 2rem;
  }

  .step-circle {
    width: 80px;
    height: 80px;
    font-size: 2rem;
  }

  .demo-layout {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}

@media (max-width: 768px) {
  .booklet-hero {
    min-height: auto;
    padding: 5rem 0;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle-large {
    font-size: 1.125rem;
  }

  .hero-stats {
    gap: 2rem;
  }

  .stat-icon {
    font-size: 2rem;
  }

  .workflow-step {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .step-line {
    display: none;
  }

  .step-title {
    font-size: 1.5rem;
  }

  .step-description {
    font-size: 1rem;
  }

  .phone-mockup {
    width: 260px;
    height: 520px;
  }

  .booklet-how-it-works {
    padding: 4rem 0;
  }

  .booklet-demo {
    padding: 4rem 0;
  }

  .booklet-final-cta {
    padding: 4rem 0;
  }
}

@media (max-width: 640px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-btn-primary {
    font-size: 1rem;
    padding: 1rem 2rem;
  }

  .hero-stats {
    flex-direction: column;
    gap: 1.5rem;
  }

  .final-cta-content h2 {
    font-size: 1.75rem;
  }

  .cta-btn-large {
    font-size: 1rem;
    padding: 1rem 2rem;
    width: 100%;
  }
}
</style>

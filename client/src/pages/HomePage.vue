<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import FeedbackForm from '@/components/FeedbackForm.vue'

const authStore = useAuthStore()
const router = useRouter()

// Animation states
const heroVisible = ref(false)
const statsVisible = ref(false)
const scanAnimating = ref(false)
const bookCount = ref(0)
const userCount = ref(0)
const scanCount = ref(0)

// Book scanning simulation
const currentBookIndex = ref(0)
const sampleBooks = [
  { title: 'The Great Gatsby', color: '#4299E1' },
  { title: 'To Kill a Mockingbird', color: '#48BB78' },
  { title: '1984', color: '#EDB95E' },
  { title: 'Pride and Prejudice', color: '#E57373' }
]

const currentBook = computed(() => sampleBooks[currentBookIndex.value])

// Number animation
const animateNumber = (target: any, end: number, duration: number) => {
  const start = 0
  const startTime = performance.now()
  
  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    // Easing function
    const easeOut = 1 - Math.pow(1 - progress, 3)
    target.value = Math.floor(easeOut * end)
    
    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }
  
  requestAnimationFrame(animate)
}

// Trigger entrance animations
onMounted(() => {
  setTimeout(() => {
    heroVisible.value = true
  }, 100)
  
  // Stats counter animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsVisible.value) {
        statsVisible.value = true
        animateNumber(bookCount, 50000, 2000)
        animateNumber(userCount, 2500, 2000)
        animateNumber(scanCount, 125000, 2000)
      }
    })
  }, { threshold: 0.3 })
  
  const statsSection = document.querySelector('.stats-counter')
  if (statsSection) observer.observe(statsSection)
  
  // Cycle through books
  setInterval(() => {
    currentBookIndex.value = (currentBookIndex.value + 1) % sampleBooks.length
  }, 3000)
})
</script>

<template>
  <div class="booklet-home-page">
    <!-- Hero Section - Visual First -->
    <section class="booklet-hero" :class="{ 'hero-visible': heroVisible }">
      <!-- Atmospheric background -->
      <div class="hero-background-layer">
        <div class="hero-bg-image"></div>
        <div class="hero-bg-overlay"></div>
      </div>

      <div class="booklet-container hero-container">
        <div class="hero-layout">
          <!-- Left: Editorial Content -->
          <div class="hero-content fade-in-up" style="--delay: 0s">
            <h1 class="hero-headline">
              <span class="headline-line">See it.</span>
              <span class="headline-emphasis">Scan it.</span>
              <span class="headline-line">Save it.</span>
            </h1>
            
            <p class="hero-description">
              Your personal little library.
            </p>

            <div class="hero-cta">
              <router-link
                v-if="!authStore.isAuthenticated"
                to="/signup"
                class="cta-button-hero"
              >
                <span class="button-text">Start your collection</span>
                <span class="button-arrow">→</span>
              </router-link>
              <router-link
                v-else
                to="/books/add"
                class="cta-button-hero"
              >
                <span class="button-text">Add your first book</span>
                <span class="button-arrow">→</span>
              </router-link>
            </div>
          </div>

          <!-- Right: Product Preview -->
          <div class="hero-visual fade-in-up" style="--delay: 0.15s">
            <!-- Phone interface -->
            <div class="hero-phone-wrapper">
              <div class="phone-interface">
                <div class="phone-screen">
                  <div class="scan-view">
                    <!-- App header with logo -->
                    <div class="phone-header">
                      <img src="/booklet-logo.png" alt="BOOKLET" class="phone-logo" />
                    </div>

                    <!-- Scanning viewfinder -->
                    <div class="viewfinder">
                      <div class="corner tl"></div>
                      <div class="corner tr"></div>
                      <div class="corner bl"></div>
                      <div class="corner br"></div>
                      
                      <!-- ISBN Barcode -->
                      <div class="barcode-wrapper">
                        <div class="barcode">
                          <div class="barcode-bar" v-for="i in 13" :key="i"></div>
                        </div>
                        <div class="isbn-text">978-0-7432-7356-5</div>
                      </div>
                      
                      <div class="scan-beam"></div>
                    </div>
                    
                    <!-- Book result card -->
                    <div class="book-result-card">
                      <div class="book-cover-thumb" :style="{ backgroundColor: currentBook.color }">
                        <div class="book-spine"></div>
                      </div>
                      <div class="book-result-info">
                        <div class="book-result-title">{{ currentBook.title }}</div>
                        <div class="book-result-status">
                          <span class="status-check">✓</span>
                          <span>Added</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Social Proof / Stats Counter  To be added later dynamically from DB-->
<!--    <section class="stats-counter">-->
<!--      <div class="booklet-container">-->
<!--        <div class="stats-grid">-->
<!--          <div class="stat-item">-->
<!--            <div class="stat-number">{{ bookCount.toLocaleString() }}+</div>-->
<!--            <div class="stat-label">Books Catalogued</div>-->
<!--          </div>-->
<!--          <div class="stat-item">-->
<!--            <div class="stat-number">{{ userCount.toLocaleString() }}+</div>-->
<!--            <div class="stat-label">Happy Readers</div>-->
<!--          </div>-->
<!--          <div class="stat-item">-->
<!--            <div class="stat-number">{{ scanCount.toLocaleString() }}+</div>-->
<!--            <div class="stat-label">Scans Completed</div>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
<!--    </section>-->

    <!-- How It Works - Visual Journey -->
    <section class="booklet-how-it-works">
      <div class="booklet-container">
        <!-- Visual journey layout -->
        <div class="workflow-journey">
          <!-- Step 1 - Scan -->
          <div class="workflow-step">
            <div class="step-visual">
              <div class="visual-preview">
                <div class="preview-barcode">
                  <div class="barcode-line" v-for="i in 8" :key="i"></div>
                </div>
              </div>
            </div>
            <div class="step-content">
              <h3 class="step-title">Scan it</h3>
              <p class="step-description">Point your camera at the barcode.</p>
            </div>
          </div>

          <div class="workflow-connector">→</div>

          <!-- Step 2 - Add -->
          <div class="workflow-step">
            <div class="step-visual">
              <div class="visual-preview">
                <div class="preview-book">
                  <div class="book-mini" :style="{ backgroundColor: '#6B7C6E' }"></div>
                  <div class="book-details-mini">
                    <div class="detail-line"></div>
                    <div class="detail-line short"></div>
                  </div>
                </div>
              </div>
            </div>
            <div class="step-content">
              <h3 class="step-title">Add it</h3>
              <p class="step-description">Details retrieved automatically.</p>
            </div>
          </div>

          <div class="workflow-connector">→</div>

          <!-- Step 3 - Track -->
          <div class="workflow-step">
            <div class="step-visual">
              <div class="visual-preview">
                <div class="preview-collection">
                  <div class="collection-book" v-for="i in 6" :key="i" 
                    :style="{ backgroundColor: ['#8B7355', '#6B7C6E', '#B77B6A', '#849384', '#A68A6F', '#C99584'][i-1] }">
                  </div>
                </div>
              </div>
            </div>
            <div class="step-content">
              <h3 class="step-title">Keep track</h3>
              <p class="step-description">Your collection grows.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Library Preview -->
    <section class="booklet-library-preview">
      <div class="booklet-container">
        <h2 class="preview-heading">Your personal library</h2>
        
        <!-- Mock Collection Display -->
        <div class="mock-library">
          <div class="library-controls">
            <div class="control-item">
              <i class="bi bi-search"></i>
              <span>Search</span>
            </div>
            <div class="control-item active">
              <span>All Books</span>
            </div>
            <div class="control-item">
              <span>To Read</span>
            </div>
            <div class="control-item">
              <span>Read</span>
            </div>
          </div>

          <div class="book-grid-preview">
            <!-- Show 4 sample books with titles on desktop/tablet -->
            <div class="book-preview book-preview-desktop" v-for="(book, i) in sampleBooks" :key="i">
              <div class="book-cover-preview" :style="{ backgroundColor: book.color }">
                <div class="cover-spine"></div>
              </div>
              <div class="book-preview-info">
                <div class="book-preview-title">{{ book.title }}</div>
                <div class="book-preview-status">
                  <i class="bi bi-bookmark-fill"></i>
                </div>
              </div>
            </div>
            
            <!-- Additional 4 books (desktop/tablet only) -->
            <div class="book-preview book-preview-desktop" v-for="i in 4" :key="'extra-' + i">
              <div class="book-cover-preview" :style="{ backgroundColor: ['#A68A6F', '#849384', '#C99584', '#8B7355'][i-1] }">
                <div class="cover-spine"></div>
              </div>
            </div>

            <!-- Mobile: Show only 6 books without titles -->
            <div class="book-preview book-preview-mobile" v-for="i in 6" :key="'mobile-' + i">
              <div class="book-cover-preview" :style="{ backgroundColor: ['#4299E1', '#48BB78', '#EDB95E', '#E57373', '#A68A6F', '#849384'][i-1] }">
                <div class="cover-spine"></div>
              </div>
            </div>
          </div>

          <div class="library-features">
            <div class="feature-label">
              <i class="bi bi-upc-scan"></i>
              <span>Barcode scanning</span>
            </div>
            <div class="feature-label">
              <i class="bi bi-info-circle"></i>
              <span>Automatic details</span>
            </div>
            <div class="feature-label">
              <i class="bi bi-bookmark"></i>
              <span>Reading status</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Use Case / Scenarios -->
<!--    <section class="booklet-scenarios">-->
<!--      <div class="booklet-container">-->
<!--        <div class="section-header-centered">-->
<!--          <span class="section-eyebrow">Real-World Magic</span>-->
<!--          <h2 class="booklet-heading-xl">Perfect For Every Reader</h2>-->
<!--        </div>-->

<!--        <div class="scenarios-grid">-->
<!--          <div class="scenario-card">-->
<!--            <div class="scenario-emoji">📚</div>-->
<!--            <h3 class="scenario-title">The Bookshop Browser</h3>-->
<!--            <p class="scenario-text">-->
<!--              "I love browsing Waterstones on weekends, but I never remember which books caught my eye. Now I just scan and decide later!"-->
<!--            </p>-->
<!--            <div class="scenario-author">— Sarah, London</div>-->
<!--          </div>-->

<!--          <div class="scenario-card">-->
<!--            <div class="scenario-emoji">🎓</div>-->
<!--            <h3 class="scenario-title">The Student</h3>-->
<!--            <p class="scenario-text">-->
<!--              "Perfect for capturing reading lists from professors. I scan textbook recommendations in the university library and buy them online later."-->
<!--            </p>-->
<!--            <div class="scenario-author">— James, Edinburgh</div>-->
<!--          </div>-->

<!--          <div class="scenario-card">-->
<!--            <div class="scenario-emoji">📖</div>-->
<!--            <h3 class="scenario-title">The Book Club Organizer</h3>-->
<!--            <p class="scenario-text">-->
<!--              "I scan books during our monthly meetings so I never forget what we discussed. My book club loves seeing my organized reading list!"-->
<!--            </p>-->
<!--            <div class="scenario-author">— Priya, Manchester</div>-->
<!--          </div>-->
<!--        </div>-->
<!--      </div>-->
<!--    </section>-->

    <!-- Final CTA -->
    <section class="booklet-final-cta">
      <div class="cta-texture"></div>
      
      <div class="booklet-container">
        <div class="final-cta-content">
          <h2 class="cta-headline">Start your collection</h2>
          <p class="cta-subtitle">Every book deserves a home.</p>
          
          <router-link
            v-if="!authStore.isAuthenticated"
            to="/signup"
            class="cta-button-final"
          >
            <span class="button-text">Get started</span>
            <span class="button-arrow">→</span>
          </router-link>
          <router-link
            v-else
            to="/books/add"
            class="cta-button-final"
          >
            <span class="button-text">Add a book</span>
            <span class="button-arrow">→</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Feedback Section -->
    <section class="booklet-feedback-section">
      <div class="booklet-container">
        <FeedbackForm />
      </div>
    </section>

    <!-- Footer -->
    <footer class="booklet-footer">
      <div class="booklet-container">
        <div class="footer-content">
          <img src="/booklet-logo.png" alt="BOOKLET" class="footer-logo" />
          <p class="footer-tagline">A little home for your books.</p>
        </div>
        <div class="footer-bottom">
          <span style="color: var(--booklet-text-muted);">
  &copy; 2027 BOOKLET -
</span>
          <a
            href="https://www.rohailramesh.com"
            style="text-decoration: none; color: var(--booklet-text-muted); border-bottom: 1px solid var(--booklet-text-muted);"
            target="_blank"
            rel="noopener noreferrer"
          >ROHAIL RAMESH</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ==========================================
   BOOKLET HOME PAGE - EDITORIAL BOOKSHOP
   ========================================== */

.booklet-home-page {
  min-height: 100vh;
  background: var(--booklet-bg-ivory);
  overflow-x: hidden;
}

/* ==========================================
   HERO SECTION - VISUAL FIRST
   ========================================== */

.booklet-hero {
  position: relative;
  min-height: 85vh;
  display: flex;
  align-items: center;
  padding: 8rem 0 6rem;
  border-bottom: 1px solid var(--booklet-border);
  overflow: hidden;
}

/* Atmospheric background layer */
.hero-background-layer {
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0;
  animation: bgFadeIn 1.2s ease-out 0.2s forwards;
}

@keyframes bgFadeIn {
  to { opacity: 1; }
}

.hero-bg-image {
  position: absolute;
  inset: 0;
  background: 
    url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600&q=80') center/cover;
}

.hero-bg-overlay {
  position: absolute;
  inset: 0;
  background: 
    linear-gradient(to bottom, 
      rgba(255, 255, 255, 0.82) 0%, 
      rgba(250, 247, 242, 0.85) 50%, 
      rgba(250, 247, 242, 0.88) 100%);
}

[data-theme="dark"] .hero-bg-overlay {
  background: 
    linear-gradient(to bottom, 
      rgba(15, 18, 16, 0.85) 0%, 
      rgba(15, 18, 16, 0.88) 50%, 
      rgba(15, 18, 16, 0.92) 100%);
}

.hero-container {
  position: relative;
  z-index: 10;
}

/* Hero layout */
.hero-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6rem;
  align-items: center;
}

/* Editorial content */
.hero-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.hero-logo {
  width: 120px;
  height: auto;
  margin-bottom: 1rem;
}

.hero-headline {
  font-family: var(--booklet-font-serif);
  font-size: 4rem;
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--booklet-text-dark);
}

.hero-headline span {
  display: block;
}

.headline-line {
  font-size: 0.6em;
  font-weight: 400;
  color: var(--booklet-text-body);
}

.headline-emphasis {
  font-size: 1em;
  font-weight: 500;
  font-style: italic;
  color: var(--booklet-text-dark);
  margin: 0.1em 0;
}

.hero-description {
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
  max-width: 400px;
}

/* Fade in up animation */
.fade-in-up {
  opacity: 0;
  animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--delay, 0s);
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

/* Hero CTA */
.hero-cta {
  display: inline-block;
}

.cta-button-hero {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: var(--booklet-forest);
  color: white;
  border: none;
  border-radius: 4px;
  font-family: var(--booklet-font-sans);
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(45, 62, 43, 0.15);
}

.cta-button-hero:hover {
  background: var(--booklet-charcoal);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(45, 62, 43, 0.2);
  color: white;
}

.button-text {
  position: relative;
}

.button-arrow {
  font-size: 1.25rem;
  transition: transform 0.25s ease;
}

.cta-button-hero:hover .button-arrow {
  transform: translateX(3px);
}

/* Hero Visual */
.hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-phone-wrapper {
  position: relative;
}

/* Phone Interface */
.phone-interface {
  position: relative;
  width: 300px;
  height: 620px;
  transition: transform 0.3s ease;
}

.phone-interface:hover {
  transform: translateY(-6px);
}

.phone-screen {
  width: 100%;
  height: 100%;
  background: var(--booklet-surface-white);
  border-radius: 32px;
  overflow: hidden;
  box-shadow: 
    0 0 0 8px var(--booklet-charcoal),
    0 0 0 9px rgba(42, 45, 46, 0.1),
    0 24px 64px rgba(42, 45, 46, 0.2);
}

[data-theme="dark"] .phone-screen {
  background: #1e201e;
  box-shadow: 
    0 0 0 8px #3f423f,
    0 0 0 9px rgba(255, 255, 255, 0.05),
    0 24px 64px rgba(0, 0, 0, 0.8);
}

/* Scan View */
.scan-view {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 1.5rem 2rem;
  background: linear-gradient(to bottom, var(--booklet-bg-page) 0%, var(--booklet-surface-white) 100%);
}

/* Phone Header */
.phone-header {
  width: 100%;
  display: flex;
  justify-content: center;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--booklet-border);
  margin-bottom: 1rem;
}

.phone-logo {
  height: 28px;
  width: auto;
}

/* Viewfinder */
.viewfinder {
  width: 160px;
  height: 160px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 0.5rem;
}

.corner {
  position: absolute;
  width: 40px;
  height: 40px;
  border: 2px solid var(--booklet-green);
  z-index: 3;
}

.corner.tl { 
  top: 0; 
  left: 0; 
  border-right: none; 
  border-bottom: none; 
  border-radius: 4px 0 0 0;
}

.corner.tr { 
  top: 0; 
  right: 0; 
  border-left: none; 
  border-bottom: none; 
  border-radius: 0 4px 0 0;
}

.corner.bl { 
  bottom: 0; 
  left: 0; 
  border-right: none; 
  border-top: none; 
  border-radius: 0 0 0 4px;
}

.corner.br { 
  bottom: 0; 
  right: 0; 
  border-left: none; 
  border-top: none; 
  border-radius: 0 0 4px 0;
}

/* Barcode */
.barcode-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
  padding: 0.75rem 1rem;
  background: var(--booklet-surface-white);
  border-radius: 4px;
  border: 1px solid var(--booklet-border);
  box-shadow: 0 2px 8px rgba(42, 45, 46, 0.08);
  z-index: 1;
}

.barcode {
  display: flex;
  align-items: center;
  gap: 1px;
  padding: 0.375rem;
}

.barcode-bar {
  width: 2px;
  height: 40px;
  background: var(--booklet-text-dark);
}

.barcode-bar:nth-child(odd) {
  height: 38px;
}

.barcode-bar:nth-child(3n) {
  width: 3px;
}

.isbn-text {
  font-size: 0.6875rem;
  font-family: 'Courier New', monospace;
  color: var(--booklet-text-muted);
  font-weight: 500;
  letter-spacing: 0.5px;
}

.scan-beam {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--booklet-green) 30%, var(--booklet-green) 70%, transparent);
  box-shadow: 0 0 8px var(--booklet-green);
  animation: scanBeam 2.5s ease-in-out infinite;
  z-index: 2;
}

@keyframes scanBeam {
  0%, 100% { 
    top: 0; 
    opacity: 0; 
  }
  10% { 
    opacity: 0.6; 
  }
  50% { 
    top: 100%; 
    opacity: 0.6;
  }
  60% {
    opacity: 0;
  }
}

/* Book Result Card */
.book-result-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  max-width: 100%;
  padding: 0.75rem;
  background: var(--booklet-surface-white);
  border-radius: 6px;
  border: 1px solid var(--booklet-border);
  box-shadow: 0 4px 12px rgba(42, 45, 46, 0.08);
  animation: cardSlideUp 0.5s ease-out 1s both;
  flex-shrink: 0;
}

@keyframes cardSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.book-cover-thumb {
  width: 44px;
  height: 64px;
  border-radius: 2px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(42, 45, 46, 0.15);
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
}

.book-spine {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: rgba(0, 0, 0, 0.15);
}

.book-result-info {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.book-result-title {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  font-family: var(--booklet-font-serif);
  margin-bottom: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.3;
}

.book-result-status {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.6875rem;
  color: var(--booklet-green);
  font-weight: 500;
}

.status-check {
  font-size: 0.75rem;
  font-weight: 700;
}

/* Decorative reading quote */
.hero-quote {
  position: absolute;
  bottom: 40px;
  right: -60px;
  z-index: 2;
  opacity: 0;
  animation: quoteReveal 0.8s ease-out 1.2s forwards;
}

@keyframes quoteReveal {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.quote-mark {
  font-family: var(--booklet-font-serif);
  font-size: 6rem;
  line-height: 0.5;
  color: var(--booklet-green);
  opacity: 0.15;
  margin-bottom: -1rem;
}

.quote-text {
  font-family: var(--booklet-font-serif);
  font-size: 0.9375rem;
  font-style: italic;
  color: var(--booklet-text-muted);
  margin: 0;
  white-space: nowrap;
}

/* ==========================================
   STATS COUNTER SECTION
   ========================================== */

.stats-counter {
  background: linear-gradient(to bottom, var(--booklet-surface-white), var(--booklet-bg-page));
  padding: 4rem 0;
  border-top: 1px solid var(--booklet-border);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 3rem;
  max-width: 900px;
  margin: 0 auto;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 3.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, var(--booklet-navy), var(--booklet-accent-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  margin-bottom: 0.75rem;
  font-family: var(--booklet-font-sans);
}

.stat-label {
  font-size: 0.9375rem;
  color: var(--booklet-text-muted);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* ==========================================
   HOW IT WORKS - VISUAL JOURNEY
   ========================================== */

.booklet-how-it-works {
  background: var(--booklet-bg-ivory);
  padding: 6rem 0;
  border-top: 1px solid var(--booklet-border);
}

.workflow-journey {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  gap: 2rem;
  max-width: 1100px;
  margin: 0 auto;
  align-items: center;
}

.workflow-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.5rem;
}

.workflow-connector {
  font-size: 2rem;
  color: var(--booklet-green);
  opacity: 0.3;
}

.step-visual {
  width: 140px;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.visual-preview {
  width: 100%;
  height: 100%;
  background: var(--booklet-surface-white);
  border: 1px solid var(--booklet-border);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(42, 45, 46, 0.08);
  transition: all 0.3s ease;
}

.workflow-step:hover .visual-preview {
  box-shadow: 0 4px 16px rgba(42, 45, 46, 0.12);
  transform: translateY(-2px);
}

/* Barcode preview */
.preview-barcode {
  display: flex;
  gap: 2px;
  padding: 1rem;
}

.barcode-line {
  width: 3px;
  height: 50px;
  background: var(--booklet-text-dark);
}

.barcode-line:nth-child(even) {
  height: 45px;
}

.barcode-line:nth-child(3n) {
  width: 4px;
}

/* Book preview */
.preview-book {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
}

.book-mini {
  width: 30px;
  height: 44px;
  border-radius: 2px;
  box-shadow: 0 2px 4px rgba(42, 45, 46, 0.2);
}

.book-details-mini {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.detail-line {
  width: 50px;
  height: 3px;
  background: var(--booklet-text-muted);
  border-radius: 2px;
}

.detail-line.short {
  width: 35px;
}

/* Collection preview */
.preview-collection {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.375rem;
  padding: 1rem;
}

.collection-book {
  width: 24px;
  height: 36px;
  border-radius: 2px;
  box-shadow: 0 1px 3px rgba(42, 45, 46, 0.2);
}

.step-content {
  max-width: 180px;
}

.step-title {
  font-family: var(--booklet-font-serif);
  font-size: 1.375rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.step-description {
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--booklet-text-muted);
}

/* ==========================================
   LIBRARY PREVIEW
   ========================================== */

.booklet-library-preview {
  background: var(--booklet-surface-white);
  padding: 6rem 0;
  border-top: 1px solid var(--booklet-border);
}

.preview-heading {
  font-family: var(--booklet-font-serif);
  font-size: 2.5rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  text-align: center;
  margin-bottom: 3rem;
  letter-spacing: -0.015em;
}

.mock-library {
  max-width: 900px;
  margin: 0 auto;
  background: var(--booklet-surface-white);
  border: 1px solid var(--booklet-border);
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 4px 16px rgba(42, 45, 46, 0.08);
}

.library-controls {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--booklet-border);
  flex-wrap: wrap;
}

.control-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border: 1px solid var(--booklet-border);
  border-radius: 4px;
  background: var(--booklet-bg-page);
  font-size: 0.875rem;
  color: var(--booklet-text-muted);
  transition: all 0.2s ease;
}

.control-item.active {
  background: var(--booklet-green);
  color: white;
  border-color: var(--booklet-green);
}

[data-theme="dark"] .control-item.active {
  background: var(--booklet-green);
  color: var(--booklet-text-dark);
}

.control-item i {
  font-size: 1rem;
}

.book-grid-preview {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 1.5rem 1rem;
  margin-bottom: 2rem;
}

.book-preview {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.book-preview-mobile {
  display: none;
}

.book-cover-preview {
  width: 100%;
  aspect-ratio: 2/3;
  border-radius: 2px;
  box-shadow: 0 2px 8px rgba(42, 45, 46, 0.12);
  position: relative;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.book-preview:hover .book-cover-preview {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(42, 45, 46, 0.16);
}

.cover-spine {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: rgba(0, 0, 0, 0.15);
}

.book-preview-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.book-preview-title {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  font-family: var(--booklet-font-serif);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.book-preview-status {
  color: var(--booklet-green);
  font-size: 0.875rem;
  flex-shrink: 0;
}

.library-features {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  padding-top: 1.5rem;
  border-top: 1px solid var(--booklet-border);
}

.feature-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--booklet-text-muted);
}

.feature-label i {
  font-size: 1rem;
  color: var(--booklet-green);
}

/* ==========================================
   SCENARIOS / USE CASES SECTION
   ========================================== */

.booklet-scenarios {
  background: linear-gradient(135deg, #f8fafc 0%, #e8eef5 100%);
  padding: 6rem 0;
}

.scenarios-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.scenario-card {
  background: var(--booklet-surface-white);
  border-radius: var(--booklet-radius-lg);
  padding: 2.5rem;
  box-shadow: var(--booklet-shadow-md);
  border: 1px solid var(--booklet-border);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.scenario-card::before {
  content: '"';
  position: absolute;
  top: -10px;
  left: 20px;
  font-size: 8rem;
  font-family: Georgia, serif;
  color: var(--booklet-bg-page);
  line-height: 1;
  z-index: 0;
}

.scenario-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--booklet-shadow-lg);
}

.scenario-emoji {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 1;
}

.scenario-title {
  font-family: var(--booklet-font-serif);
  font-size: 1.375rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
}

.scenario-text {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--booklet-text-body);
  font-style: italic;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 1;
}

.scenario-author {
  font-size: 0.9375rem;
  color: var(--booklet-text-muted);
  font-weight: 500;
  position: relative;
  z-index: 1;
}

/* ==========================================
   FINAL CTA
   ========================================== */

.booklet-final-cta {
  background: var(--booklet-forest);
  padding: 6rem 0;
  position: relative;
  overflow: hidden;
}

[data-theme="dark"] .booklet-final-cta {
  background: linear-gradient(135deg, #1e2a1e 0%, #1a1c1a 100%);
}

[data-theme="dark"] .cta-headline,
[data-theme="dark"] .cta-subtitle {
  color: var(--booklet-text-dark);
}

[data-theme="dark"] .cta-button-final {
  background: var(--booklet-green);
  color: var(--booklet-bg-ivory);
}

[data-theme="dark"] .cta-button-final:hover {
  background: var(--booklet-green-light);
}

.cta-texture {
  position: absolute;
  inset: 0;
  opacity: 0.03;
  background-image: 
    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px);
  pointer-events: none;
}

.final-cta-content {
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.cta-headline {
  font-family: var(--booklet-font-serif);
  font-size: 3rem;
  font-weight: 500;
  line-height: 1.2;
  color: white;
  margin-bottom: 1rem;
  letter-spacing: -0.015em;
}

.cta-subtitle {
  font-size: 1.125rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 2.5rem;
}

.cta-button-final {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: white;
  color: var(--booklet-forest);
  border: none;
  border-radius: 4px;
  font-family: var(--booklet-font-sans);
  font-weight: 500;
  font-size: 1rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.cta-button-final:hover {
  background: var(--booklet-bg-ivory);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
  color: var(--booklet-forest);
}

.cta-button-final .button-text {
  position: relative;
}

.cta-button-final .button-arrow {
  font-size: 1.25rem;
  transition: transform 0.25s ease;
}

.cta-button-final:hover .button-arrow {
  transform: translateX(3px);
}

/* ==========================================
   FEEDBACK SECTION
   ========================================== */

.booklet-feedback-section {
  background: var(--booklet-bg-ivory);
  padding: 6rem 0;
  border-top: 1px solid var(--booklet-border);
}

/* ==========================================
   FOOTER
   ========================================== */

.booklet-footer {
  background: var(--booklet-bg-beige);
  padding: 3rem 0 2rem;
  border-top: 1px solid var(--booklet-border);
}

.footer-content {
  text-align: center;
  margin-bottom: 1.5rem;
}

.footer-logo {
  width: 80px;
  height: auto;
  margin: 0 auto 0.75rem;
  display: block;
}

.footer-tagline {
  color: var(--booklet-text-muted);
  font-size: 0.9375rem;
  line-height: 1.5;
}

.footer-bottom {
  padding-top: 1.5rem;
  border-top: 1px solid var(--booklet-border);
  text-align: center;
}

.footer-bottom p {
  margin: 0;
  font-size: 0.875rem;
  color: var(--booklet-text-muted);
}

/* ==========================================
   RESPONSIVE DESIGN
   ========================================== */

/* Tablet - Medium (768px and below) - Keep side by side */
@media (max-width: 768px) {
  .booklet-hero {
    min-height: auto;
    padding: 6rem 0 4rem;
  }

  .hero-layout {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero-logo {
    width: 100px;
  }

  .hero-headline {
    font-size: 3rem;
  }

  .hero-content {
    text-align: center;
  }

  .hero-description {
    margin: 0 auto;
  }

  .phone-interface {
    width: 280px;
    height: 580px;
    margin: 0 auto;
  }

  .workflow-journey {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .workflow-connector {
    display: none;
  }

  .step-visual {
    width: 120px;
    height: 120px;
  }

  .book-grid-preview {
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
  }

  .book-preview-desktop {
    display: none;
  }

  .book-preview-mobile {
    display: flex;
  }

  .preview-heading {
    font-size: 2rem;
  }

  .cta-headline {
    font-size: 2.5rem;
  }

  .booklet-how-it-works,
  .booklet-library-preview,
  .booklet-final-cta {
    padding: 4rem 0;
  }
}

@media (max-width: 640px) {
  .booklet-hero {
    padding: 5rem 0 3rem;
  }

  .hero-logo {
    width: 80px;
  }

  .hero-headline {
    font-size: 3.5rem;
  }

  .headline-line {
    font-size: 0.55em;
  }

  .headline-emphasis {
    font-size: 1em;
  }

  .hero-description {
    font-size: 1rem;
  }

  .cta-button-hero {
    width: 100%;
    justify-content: center;
  }

  .phone-interface {
    width: 260px;
    height: 540px;
  }

  .step-visual {
    width: 100px;
    height: 100px;
  }

  .step-title {
    font-size: 1.25rem;
  }

  .step-description {
    font-size: 0.875rem;
  }

  .mock-library {
    padding: 1.5rem;
  }

  .book-grid-preview {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }

  .book-preview-desktop {
    display: none;
  }

  .book-preview-mobile {
    display: flex;
  }

  .preview-heading {
    font-size: 1.75rem;
  }

  .library-features {
    flex-direction: column;
    align-items: center;
  }

  .cta-headline {
    font-size: 2rem;
  }

  .cta-subtitle {
    font-size: 1rem;
  }

  .cta-button-final {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .hero-headline {
    font-size: 2rem;
  }

  .phone-interface {
    width: 240px;
    height: 500px;
  }

  .book-grid-preview {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
  }
}
</style>

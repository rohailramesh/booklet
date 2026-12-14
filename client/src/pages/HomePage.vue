<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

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
    <!-- Hero Section - Immersive Editorial -->
    <section class="booklet-hero" :class="{ 'hero-visible': heroVisible }">
      <!-- Atmospheric background imagery -->
      <div class="hero-background-layer">
        <div class="hero-bg-image"></div>
        <div class="hero-bg-overlay"></div>
      </div>

      <div class="booklet-container hero-container">
        <div class="hero-layout">
          <!-- Left: Editorial Content -->
          <div class="hero-content fade-in-up" style="--delay: 0s">
            <div class="hero-eyebrow"><h2>BOOKLET</h2></div>
            
            <h1 class="hero-headline">
              <span class="headline-primary">See it.</span>
              <span class="headline-emphasis">Scan it.</span>
              <span class="headline-secondary">Save it.</span>
            </h1>
            
            <p class="hero-description">
              Your personal little library. Keep track of what you've read, discover what comes next and give every book its own place.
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

          <!-- Right: Integrated Visual Composition -->
          <div class="hero-visual fade-in-up" style="--delay: 0.1s">
            <!-- Book stack visual element -->
            <div class="hero-books-stack">
              <div class="book-visual book-1"></div>
              <div class="book-visual book-2"></div>
              <div class="book-visual book-3"></div>
            </div>

            <!-- Phone interface - realistic integration -->
            <div class="hero-phone-wrapper">
              <div class="phone-interface">
                <div class="phone-screen">
                  <div class="scan-view">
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
                          <span>Added to library</span>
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

    <!-- How It Works - Visual Storytelling -->
    <section class="booklet-how-it-works">
      <div class="booklet-container">
        <div class="workflow-intro">
          <h2 class="workflow-heading">Adding books shouldn't feel like homework.</h2>
          <p class="workflow-subheading">
            Three simple steps. No spreadsheets, no endless typing, no remembering which shelf you put that book on.
          </p>
        </div>

        <!-- Visual journey layout -->
        <div class="workflow-journey">
          <!-- Step 1 - Scan -->
          <div class="workflow-step step-scan">
            <div class="step-visual">
              <div class="visual-icon scan-icon">
                <i class="bi bi-upc-scan"></i>
              </div>
            </div>
            <div class="step-content">
              <div class="step-label">Step 01</div>
              <h3 class="step-title">Scan it</h3>
              <p class="step-description">
                Point your camera at the ISBN barcode and let BOOKLET do the boring bit.
              </p>
            </div>
          </div>

          <!-- Step 2 - Add -->
          <div class="workflow-step step-add">
            <div class="step-visual">
              <div class="visual-icon add-icon">
                <i class="bi bi-plus-circle"></i>
              </div>
            </div>
            <div class="step-content">
              <div class="step-label">Step 02</div>
              <h3 class="step-title">Add it</h3>
              <p class="step-description">
                The book's title, author and cover are retrieved automatically. Your collection starts taking shape.
              </p>
            </div>
          </div>

          <!-- Step 3 - Track -->
          <div class="workflow-step step-track">
            <div class="step-visual">
              <div class="visual-icon track-icon">
                <i class="bi bi-bookmark-check"></i>
              </div>
            </div>
            <div class="step-content">
              <div class="step-label">Step 03</div>
              <h3 class="step-title">Keep track</h3>
              <p class="step-description">
                Mark books as To Read or Already Read. Finally, a place for that ever-growing reading list.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features - Asymmetric Editorial Grid -->
    <section class="booklet-features">
      <div class="booklet-container">
        <div class="features-header">
          <h2 class="features-heading">Everything your little library needs.</h2>
          <p class="features-subheading">
            Nothing complicated. Just the things that make keeping a personal library enjoyable.
          </p>
        </div>

        <!-- Asymmetric feature layout -->
        <div class="features-layout">
          <!-- Primary feature - Barcode Scanning (large) -->
          <div class="feature-primary">
            <div class="feature-visual">
              <div class="visual-preview scan-preview">
                <i class="bi bi-upc-scan"></i>
              </div>
            </div>
            <div class="feature-content">
              <h3 class="feature-title-large">Barcode Scanning</h3>
              <p class="feature-description">
                Point, scan, done. Quickly identify any book using its ISBN barcode.
              </p>
            </div>
          </div>

          <!-- Secondary features grid -->
          <div class="features-secondary">
            <div class="feature-compact">
              <i class="bi bi-info-circle feature-icon-sm"></i>
              <h4 class="feature-title-sm">Automatic Details</h4>
              <p class="feature-text-sm">
                Titles, authors and covers retrieved instantly.
              </p>
            </div>

            <div class="feature-compact">
              <i class="bi bi-collection feature-icon-sm"></i>
              <h4 class="feature-title-sm">Personal Collection</h4>
              <p class="feature-text-sm">
                All your books organised in one place.
              </p>
            </div>

            <div class="feature-compact">
              <i class="bi bi-bookmark feature-icon-sm"></i>
              <h4 class="feature-title-sm">Reading Status</h4>
              <p class="feature-text-sm">
                Track what you've read and what's waiting.
              </p>
            </div>
          </div>

          <!-- Tertiary features - minimal -->
          <div class="features-tertiary">
            <div class="feature-minimal">
              <i class="bi bi-search"></i>
              <div>
                <h5 class="feature-title-xs">Search Your Library</h5>
                <p class="feature-text-xs">Find any book instantly</p>
              </div>
            </div>

            <div class="feature-minimal">
              <i class="bi bi-keyboard"></i>
              <div>
                <h5 class="feature-title-xs">Manual ISBN Entry</h5>
                <p class="feature-text-xs">Add books when scanning isn't available</p>
              </div>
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

    <!-- Final CTA - Editorial Closing -->
    <section class="booklet-final-cta">
      <!-- Subtle background texture -->
      <div class="cta-texture"></div>
      
      <div class="booklet-container">
        <div class="final-cta-layout">
          <div class="cta-content">
            <h2 class="cta-headline">
              <span class="cta-line">Your next</span>
              <span class="cta-emphasis">favourite book</span>
              <span class="cta-line">deserves a place here.</span>
            </h2>
            <p class="cta-subtitle">
              Start building a collection that feels like yours. One book at a time.
            </p>
            
            <div class="cta-action">
              <router-link
                v-if="!authStore.isAuthenticated"
                to="/signup"
                class="cta-button-final"
              >
                <span class="button-text">Build your library</span>
                <span class="button-arrow">→</span>
              </router-link>
              <router-link
                v-else
                to="/books/add"
                class="cta-button-final"
              >
                <span class="button-text">Add your first book</span>
                <span class="button-arrow">→</span>
              </router-link>
            </div>
          </div>

          <!-- Decorative book element -->
          <div class="cta-visual">
            <div class="cta-book-stack">
              <div class="cta-book"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="booklet-footer">
      <div class="booklet-container">
        <div class="footer-content">
          <div class="footer-brand">
            <div class="footer-wordmark">BOOKLET</div>
            <p class="footer-tagline">A little home for your personal book collection.</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2027 BOOKLET. Built with care for book lovers.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ==========================================
   BOOKLET HOME PAGE - MODERN & DYNAMIC
   ========================================== */

.booklet-home-page {
  min-height: 100vh;
  background-color: var(--booklet-bg-ivory);
  overflow-x: hidden;
}

/* ==========================================
   HERO SECTION - IMMERSIVE EDITORIAL
   ========================================== */

.booklet-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--booklet-bg-ivory);
  padding: 6rem 0;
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
    linear-gradient(135deg, rgba(250, 247, 242, 0.90) 0%, rgba(245, 241, 232, 0.86) 50%, rgba(250, 247, 242, 0.83) 100%);
}

/* Hero container */
.hero-container {
  position: relative;
  z-index: 10;
}

/* Hero layout - asymmetric split */
.hero-layout {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 4rem;
  align-items: stretch;
  min-height: 600px;
}

/* Editorial content */
.hero-content {
  position: relative;
  z-index: 20;
  padding: 2.5rem;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 8px 32px rgba(42, 45, 46, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}

.hero-eyebrow {
  font-family: var(--booklet-font-sans);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--booklet-green);
  text-transform: uppercase;
  margin-bottom: 2.5rem;
  opacity: 0.8;
}

/* Large expressive headline */
.hero-headline {
  font-family: var(--booklet-font-serif);
  font-size: 4.5rem;
  font-weight: 400;
  line-height: 1.1;
  margin-bottom: 2rem;
  letter-spacing: -0.025em;
  color: var(--booklet-text-dark);
}

.hero-headline span {
  display: block;
}

.headline-primary {
  font-size: 0.65em;
  font-weight: 400;
  color: var(--booklet-text-body);
  margin-bottom: 0.1em;
}

.headline-emphasis {
  font-size: 1em;
  font-weight: 500;
  font-style: italic;
  color: var(--booklet-text-dark);
  margin-bottom: 0.05em;
}

.headline-secondary {
  font-size: 0.65em;
  font-weight: 400;
  color: var(--booklet-text-body);
}

.hero-description {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--booklet-text-body);
  margin-bottom: 3rem;
  max-width: 460px;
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

/* Hero Visual - Layered composition */
.hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 600px;
  z-index: 15;
}

/* Book stack - visual depth */
.hero-books-stack {
  position: absolute;
  left: -40px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
}


.book-visual {
  width: 180px;
  height: 240px;
  background: linear-gradient(135deg, var(--booklet-earth-brown) 0%, var(--booklet-earth-terracotta) 100%);
  border-radius: 2px;
  box-shadow: 
    inset -2px 0 0 rgba(0, 0, 0, 0.15),
    0 8px 24px rgba(42, 45, 46, 0.15);
  position: absolute;
  opacity: 0;
  animation: bookReveal 0.8s ease-out forwards;
}

.book-1 {
  transform: rotate(-8deg) translateX(0);
  background: linear-gradient(135deg, #8B7355 0%, #A68A6F 100%);
  animation-delay: 0.3s;
}

.book-2 {
  transform: rotate(-3deg) translateX(15px);
  background: linear-gradient(135deg, #6B7C6E 0%, #849384 100%);
  animation-delay: 0.5s;
}

.book-3 {
  transform: rotate(2deg) translateX(30px);
  background: linear-gradient(135deg, #B77B6A 0%, #C99584 100%);
  animation-delay: 0.7s;
}

@keyframes bookReveal {
  from {
    opacity: 0;
    transform: translateY(20px) rotate(0deg);
  }
  to {
    opacity: 1;
  }
}

/* Phone wrapper - realistic integration */
.hero-phone-wrapper {
  position: relative;
  z-index: 3;
  transform: translateX(-20px);
}

/* Phone Interface - Realistic & Minimal */
.phone-interface {
  position: relative;
  width: 280px;
  height: 580px;
  transition: transform 0.3s ease;
}

.hero-visual:hover .phone-interface {
  transform: translateY(-4px);
}

.phone-screen {
  width: 100%;
  height: 100%;
  background: white;
  border-radius: 32px;
  overflow: hidden;
  box-shadow: 
    0 0 0 8px var(--booklet-charcoal),
    0 0 0 9px rgba(42, 45, 46, 0.1),
    0 24px 64px rgba(42, 45, 46, 0.2);
}

/* Scan View */
.scan-view {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 3rem 1.5rem 2rem;
  background: linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%);
}

/* Viewfinder */
.viewfinder {
  width: 180px;
  height: 180px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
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
  background: white;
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
  background: white;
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
   HOW IT WORKS - VISUAL STORYTELLING
   ========================================== */

.booklet-how-it-works {
  background-color: var(--booklet-surface-white);
  padding: 7rem 0;
  border-top: 1px solid var(--booklet-border);
  position: relative;
}

.workflow-intro {
  max-width: 800px;
  margin: 0 auto 5rem;
  text-align: center;
}

.workflow-heading {
  font-family: var(--booklet-font-serif);
  font-size: 2.75rem;
  font-weight: 400;
  line-height: 1.25;
  color: var(--booklet-text-dark);
  margin-bottom: 1.5rem;
  letter-spacing: -0.015em;
}

.workflow-subheading {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--booklet-text-body);
  max-width: 640px;
  margin: 0 auto;
}

/* Connected visual journey */
.workflow-journey {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1100px;
  margin: 0 auto;
  position: relative;
}

.workflow-step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* Step visual with icons */
.step-visual {
  position: relative;
  margin-bottom: 2rem;
}

.visual-icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--booklet-green-bg);
  border-radius: 50%;
  color: var(--booklet-green);
  font-size: 2rem;
  position: relative;
  z-index: 2;
  transition: all 0.3s ease;
}

.workflow-step:hover .visual-icon {
  background: var(--booklet-green);
  color: white;
  transform: scale(1.08);
}





/* Step content */
.step-content {
  max-width: 300px;
}

.step-label {
  font-family: var(--booklet-font-sans);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--booklet-green);
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}

.step-title {
  font-family: var(--booklet-font-serif);
  font-size: 1.75rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  margin-bottom: 1rem;
  line-height: 1.3;
}

.step-description {
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--booklet-text-body);
}

/* ==========================================
   FEATURES - ASYMMETRIC EDITORIAL GRID
   ========================================== */

.booklet-features {
  background-color: var(--booklet-bg-beige);
  padding: 7rem 0 8rem;
  border-top: 1px solid var(--booklet-border);
}

.features-header {
  max-width: 700px;
  margin: 0 0 5rem 0;
}

.features-heading {
  font-family: var(--booklet-font-serif);
  font-size: 3rem;
  font-weight: 400;
  line-height: 1.2;
  color: var(--booklet-text-dark);
  margin-bottom: 1.25rem;
  letter-spacing: -0.015em;
}

.features-subheading {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: var(--booklet-text-body);
  max-width: 580px;
}

/* Asymmetric layout */
.features-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  grid-template-rows: auto auto;
  gap: 2.5rem;
  max-width: 1200px;
}

/* Primary feature - large emphasis */
.feature-primary {
  grid-column: 1;
  grid-row: 1 / 3;
  background: var(--booklet-surface-white);
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius);
  padding: 3rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  transition: all 0.3s ease;
}

.feature-primary:hover {
  box-shadow: 0 8px 24px rgba(42, 45, 46, 0.1);
  transform: translateY(-2px);
}

.feature-visual {
  width: 100%;
  height: 220px;
  background: var(--booklet-green-bg);
  border-radius: var(--booklet-radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
}

.visual-preview {
  font-size: 4rem;
  color: var(--booklet-green);
  opacity: 0.6;
}

.feature-title-large {
  font-family: var(--booklet-font-serif);
  font-size: 2rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  margin-bottom: 0.75rem;
  line-height: 1.25;
}

.feature-description {
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--booklet-text-body);
}

/* Secondary features - medium cards */
.features-secondary {
  grid-column: 2;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.feature-compact {
  background: var(--booklet-surface-white);
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius);
  padding: 2rem;
  transition: all 0.25s ease;
}

.feature-compact:hover {
  border-color: var(--booklet-border-dark);
  transform: translateX(2px);
}

.feature-icon-sm {
  font-size: 1.75rem;
  color: var(--booklet-green);
  margin-bottom: 1rem;
  display: block;
}

.feature-title-sm {
  font-family: var(--booklet-font-serif);
  font-size: 1.25rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.feature-text-sm {
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
  margin: 0;
}

/* Tertiary features - minimal list */
.features-tertiary {
  grid-column: 2;
  grid-row: 2;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--booklet-surface-white);
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius);
}

.feature-minimal {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--booklet-border);
}

.feature-minimal:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.feature-minimal i {
  font-size: 1.5rem;
  color: var(--booklet-green);
  margin-top: 0.25rem;
  flex-shrink: 0;
}

.feature-title-xs {
  font-family: var(--booklet-font-serif);
  font-size: 1rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  margin: 0 0 0.25rem 0;
  line-height: 1.4;
}

.feature-text-xs {
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--booklet-text-muted);
  margin: 0;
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
   FINAL CTA SECTION
   ========================================== */

/* ==========================================
   FINAL CTA - EDITORIAL CLOSING
   ========================================== */

.booklet-final-cta {
  background: var(--booklet-forest);
  padding: 8rem 0;
  position: relative;
  overflow: hidden;
}

.cta-texture {
  position: absolute;
  inset: 0;
  opacity: 0.03;
  background-image: 
    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px);
  pointer-events: none;
}

.final-cta-layout {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 10;
}

.cta-content {
  color: white;
  max-width: 640px;
}

.cta-headline {
  font-family: var(--booklet-font-serif);
  font-size: 3.25rem;
  font-weight: 400;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  letter-spacing: -0.015em;
  color: white;
}

.cta-headline span {
  display: block;
}

.cta-line {
  font-size: 0.75em;
  font-weight: 400;
  opacity: 0.9;
}

.cta-emphasis {
  font-size: 1em;
  font-weight: 500;
  font-style: italic;
  margin: 0.1em 0;
}

.cta-subtitle {
  font-size: 1.0625rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 2.5rem;
  max-width: 500px;
}

.cta-action {
  display: inline-block;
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

/* CTA decorative visual */
.cta-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400px;
}

.cta-book-stack {
  position: relative;
  transform: rotate(-8deg);
  opacity: 0.2;
}

.cta-book {
  width: 200px;
  height: 280px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
  border-radius: 4px;
  border-left: 6px solid rgba(255, 255, 255, 0.3);
  box-shadow: 
    inset -2px 0 0 rgba(0, 0, 0, 0.1),
    0 20px 40px rgba(0, 0, 0, 0.3);
}

/* ==========================================
   FOOTER
   ========================================== */

.booklet-footer {
  background: var(--booklet-bg-beige);
  color: var(--booklet-text-body);
  padding: 3rem 0 2rem;
  border-top: 1px solid var(--booklet-border);
}

.footer-content {
  margin-bottom: 2rem;
}

.footer-brand {
  max-width: 400px;
}

.footer-wordmark {
  font-family: var(--booklet-font-serif);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  margin-bottom: 0.75rem;
  letter-spacing: 0.05em;
}

.footer-tagline {
  color: var(--booklet-text-body);
  font-size: 0.9375rem;
  line-height: 1.5;
}

.footer-bottom {
  padding-top: 2rem;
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
    padding: 4rem 0;
  }

  .hero-layout {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    min-height: auto;
  }

  .hero-content {
    padding: 2rem;
  }

  .hero-headline {
    font-size: 2.5rem;
  }

  .hero-description {
    font-size: 0.9375rem;
  }

  .hero-visual {
    min-height: 500px;
  }

  .phone-interface {
    width: 240px;
    height: 500px;
  }

  .hero-books-stack {
    left: -10px;
    display: block;
  }

  .book-visual {
    width: 140px;
    height: 190px;
  }

  .hero-quote {
    right: -20px;
    bottom: 20px;
    font-size: 0.75rem;
  }

  .quote-mark {
    font-size: 4rem;
  }

  .workflow-journey {
    grid-template-columns: 1fr;
    max-width: 500px;
    margin: 0 auto;
  }

  .step-connector {
    display: none;
  }

  .features-layout {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
  }

  .feature-primary {
    grid-column: 1;
    grid-row: auto;
  }

  .features-secondary,
  .features-tertiary {
    grid-column: 1;
    grid-row: auto;
  }

  .final-cta-layout {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .cta-visual {
    display: none;
  }

  .workflow-heading,
  .features-heading {
    font-size: 2.25rem;
  }

  .cta-headline {
    font-size: 2.5rem;
  }

  .section-heading {
    font-size: 2rem;
  }

  .section-subheading {
    font-size: 1rem;
  }

  .booklet-how-it-works,
  .booklet-features {
    padding: 4rem 0;
  }

  .workflow-steps,
  .features-grid {
    gap: 1.5rem;
  }

  .cta-headline {
    font-size: 2rem;
  }

  .cta-subtitle {
    font-size: 1rem;
  }

  .booklet-final-cta {
    padding: 4rem 0;
  }
}

/* Mobile - Stacked Layout (640px and below) */
@media (max-width: 640px) {
  .booklet-hero {
    padding: 4rem 0;
    min-height: auto;
  }

  .hero-layout {
    grid-template-columns: 1fr;
    gap: 3rem;
    min-height: auto;
  }

  .hero-content {
    padding: 2rem;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.75);
    margin: 0 auto;
    max-width: 100%;
    text-align: center;
    height: auto;
  }

  .hero-eyebrow {
    text-align: center;
  }

  .hero-cta {
    text-align: center;
  }

  .hero-description {
    margin-left: auto;
    margin-right: auto;
    max-width: 100%;
  }

  .hero-eyebrow {
    margin-bottom: 1rem;
  }

  .hero-headline {
    font-size: 1.875rem;
    margin-bottom: 1rem;
  }

  .headline-primary,
  .headline-secondary {
    font-size: 0.7em;
  }

  .headline-emphasis {
    font-size: 1em;
  }

  .hero-description {
    font-size: 0.875rem;
    margin-bottom: 1.5rem;
    max-width: 100%;
  }

  .cta-button-hero,
  .cta-button-final {
    padding: 0.875rem 1.5rem;
    font-size: 0.9375rem;
    width: 100%;
    justify-content: center;
  }

  .hero-visual {
    height: 360px;
    justify-content: center;
  }

  .phone-interface {
    width: 200px;
    height: 420px;
  }

  .phone-wrapper {
    transform: translateX(0);
  }

  .scan-view {
    padding: 2.5rem 1.25rem 1.75rem;
  }

  .viewfinder {
    width: 130px;
    height: 130px;
  }

  .corner {
    width: 30px;
    height: 30px;
  }

  /* Hide book stack on mobile */
  .hero-books-stack {
    display: none;
  }

  .hero-quote {
    display: none;
  }

  .section-heading {
    font-size: 1.75rem;
  }

  .section-subheading {
    font-size: 0.9375rem;
  }

  .booklet-how-it-works,
  .booklet-features {
    padding: 3rem 0;
  }

  .step-title {
    font-size: 1.25rem;
  }

  .step-description {
    font-size: 0.9375rem;
  }

  .feature-title {
    font-size: 1.125rem;
  }

  .feature-description {
    font-size: 0.875rem;
  }

  .cta-headline {
    font-size: 1.75rem;
  }

  .cta-subtitle {
    font-size: 0.9375rem;
  }

  .booklet-final-cta {
    padding: 3rem 0;
  }

  .footer-wordmark {
    font-size: 1.125rem;
  }

  .footer-tagline {
    font-size: 0.875rem;
  }
}

/* Mobile - Small (480px and below) */
@media (max-width: 480px) {
  .booklet-container {
    padding: 0 1.25rem;
  }

  .booklet-hero {
    padding: 3rem 0 2rem;
    min-height: auto;
  }

  .hero-layout {
    gap: 2.5rem;
  }

  .hero-content {
    padding: 1.75rem;
    background: rgba(255, 255, 255, 0.8);
  }

  .hero-headline {
    font-size: 1.75rem;
  }

  .hero-description {
    font-size: 0.875rem;
    margin-bottom: 1.5rem;
  }

  .hero-visual {
    min-height: 400px;
    height: auto;
    justify-content: center;
  }

  .hero-phone-wrapper {
    transform: translateX(0);
  }

  .phone-interface {
    width: 200px;
    height: 420px;
  }

  .scan-view {
    padding: 2rem 1rem 1.5rem;
  }

  .viewfinder {
    width: 110px;
    height: 110px;
  }

  .corner {
    width: 25px;
    height: 25px;
    border-width: 2px;
  }

  .barcode-wrapper {
    padding: 0.5rem 0.75rem;
  }

  /* Keep book stack hidden on small mobile */

  .barcode {
    padding: 0.25rem;
    gap: 1px;
  }

  .barcode-bar {
    height: 28px;
    width: 2px !important;
  }

  .barcode-bar:nth-child(odd) {
    height: 26px;
  }

  .isbn-text {
    font-size: 0.5625rem;
  }

  .book-result-card {
    padding: 0.5rem;
    gap: 0.5rem;
  }

  .book-cover-thumb {
    width: 36px;
    height: 50px;
  }

  .book-icon {
    font-size: 1.125rem;
  }

  .book-result-title {
    font-size: 0.625rem;
    margin-bottom: 0.25rem;
  }

  .book-result-status {
    font-size: 0.5625rem;
    gap: 0.25rem;
  }

  .status-dot {
    width: 4px;
    height: 4px;
  }

  .workflow-card,
  .feature-card,
  .scenario-card {
    padding: 1.75rem;
  }

  .cta-headline {
    font-size: 1.625rem;
  }

  .booklet-final-cta {
    padding: 4rem 0;
  }

  .footer-content {
    gap: 1.5rem;
  }
}
</style>

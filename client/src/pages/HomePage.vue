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
    <!-- Hero Section -->
    <section class="booklet-hero" :class="{ 'hero-visible': heroVisible }">
      <div class="hero-background">
        <div class="hero-pattern"></div>
        <div class="gradient-orbs">
          <div class="orb orb-1"></div>
          <div class="orb orb-2"></div>
          <div class="orb orb-3"></div>
        </div>
      </div>
      
      <div class="booklet-container">
        <div class="hero-content-wrapper">
          <!-- Left: Content -->
          <div class="hero-content">
            <!-- Brand name -->
            <div class="hero-brand fade-in-up" style="--delay: 0s">
              <span class="brand-name">BOOKLET</span>
            </div>
            
            <!-- Main headline -->
            <h1 class="hero-headline">
              <span class="headline-line fade-in-up" style="--delay: 0.1s">See It.</span>
              <span class="headline-line fade-in-up" style="--delay: 0.2s">Scan It.</span>
              <span class="headline-line gradient-line fade-in-up" style="--delay: 0.3s">Save It.</span>
            </h1>
            
            <!-- Subtitle -->
            <p class="hero-description fade-in-up" style="--delay: 0.4s">
              Your personal book scanner. Never forget a book you've discovered.
            </p>

            <!-- Single CTA -->
            <div class="hero-cta-single fade-in-up" style="--delay: 0.5s">
              <router-link
                v-if="!authStore.isAuthenticated"
                to="/signup"
                class="cta-button-hero"
              >
                <span class="button-text">Get Started Free</span>
                <span class="button-arrow">→</span>
                <span class="button-shine"></span>
              </router-link>
              <router-link
                v-else
                to="/books/add"
                class="cta-button-hero"
              >
                <span class="button-text">Scan Your First Book</span>
                <span class="button-arrow">→</span>
                <span class="button-shine"></span>
              </router-link>
            </div>
          </div>

          <!-- Right: Visual -->
          <div class="hero-visual fade-in-up" style="--delay: 0.3s">
            <div class="phone-mockup-clean">
              <div class="phone-frame">
                <div class="phone-notch"></div>
                <div class="phone-screen">
                  <div class="scan-interface">
                    <!-- Scanning viewfinder -->
                    <div class="viewfinder">
                      <div class="corner tl"></div>
                      <div class="corner tr"></div>
                      <div class="corner bl"></div>
                      <div class="corner br"></div>
                      
                      <!-- ISBN Barcode -->
                      <div class="barcode-wrapper">
                        <div class="barcode">
                          <div class="barcode-bar" v-for="i in 13" :key="i" :style="{ width: i % 2 === 0 ? '3px' : '2px' }"></div>
                        </div>
                        <div class="isbn-text">ISBN 9780123456</div>
                      </div>
                      
                      <div class="scan-beam"></div>
                    </div>
                    
                    <!-- Book result card -->
                    <div class="book-result-card">
                      <div class="book-cover-thumb" :style="{ background: `linear-gradient(135deg, ${currentBook.color}, ${currentBook.color}ee)` }">
                        <div class="book-icon">📖</div>
                      </div>
                      <div class="book-result-info">
                        <div class="book-result-title">{{ currentBook.title }}</div>
                        <div class="book-result-status">
                          <span class="status-dot"></span>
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

    <!-- How It Works - Interactive Cards -->
    <section class="booklet-how-it-works">
      <div class="booklet-container">
        <div class="section-header-centered">
          <span class="section-eyebrow">The Journey</span>
          <h2 class="booklet-heading-xl">How BOOKLET Works</h2>
          <p class="booklet-body-lg">Three simple steps. Endless possibilities.</p>
        </div>

        <div class="workflow-cards">
          <div class="workflow-card card-stack-hover" style="--card-index: 0">
            <div class="card-icon-wrapper">
              <div class="card-icon icon-pulse" style="--icon-color: #4299E1">
                <i class="bi bi-eye"></i>
              </div>
            </div>
            <h3 class="card-title">See It</h3>
            <p class="card-description">
              Spot an interesting book at any bookshop or library. That spine-out display that catches your eye? Don't let it slip away.
            </p>
            <div class="card-tags">
              <span class="tag">📚 Any Bookshop</span>
              <span class="tag">🏛️ Any Library</span>
            </div>
          </div>

          <div class="workflow-card card-stack-hover" style="--card-index: 1">
            <div class="card-icon-wrapper">
              <div class="card-icon icon-pulse" style="--icon-color: #48BB78; animation-delay: 0.2s">
                <i class="bi bi-upc-scan"></i>
              </div>
            </div>
            <h3 class="card-title">Scan It</h3>
            <p class="card-description">
              Point your camera at the ISBN barcode. <strong>Usually instant</strong>—title, author, cover art captured. Camera shy? Type it in. We won't judge.
            </p>
            <div class="card-tags">
              <span class="tag">📸 Scan barcode</span>
              <span class="tag">⌨️ Or type ISBN</span>
            </div>
          </div>

          <div class="workflow-card card-stack-hover" style="--card-index: 2">
            <div class="card-icon-wrapper">
              <div class="card-icon icon-pulse" style="--icon-color: #EDB95E; animation-delay: 0.4s">
                <i class="bi bi-bookmark-star"></i>
              </div>
            </div>
            <h3 class="card-title">Save It</h3>
            <p class="card-description">
              Book saved to your personal library. Access anywhere, anytime. Mark as "To Read" or "Already Read."
            </p>
            <div class="card-tags">
              <span class="tag">☁️ Cloud Synced</span>
              <span class="tag">🔒 Private</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Grid -->
    <section class="booklet-features">
      <div class="booklet-container">
        <div class="section-header-centered">
          <span class="section-eyebrow">Features</span>
          <h2 class="booklet-heading-xl">Everything You Need</h2>
        </div>

        <div class="features-grid">
          <div class="feature-card tilt-card">
            <div class="feature-icon-large" style="--feature-color: #4299E1">
              <i class="bi bi-lightning-charge-fill"></i>
            </div>
            <h3 class="feature-title">Lightning Fast Scanning</h3>
            <p class="feature-description">
              Point, scan, done. Our advanced barcode recognition captures ISBN codes in under 2 seconds with 99% accuracy.
            </p>
          </div>

          <div class="feature-card tilt-card">
            <div class="feature-icon-large" style="--feature-color: #48BB78">
              <i class="bi bi-image"></i>
            </div>
            <h3 class="feature-title">Beautiful Cover Art</h3>
            <p class="feature-description">
              Automatically fetches high-quality book covers from multiple sources. Your library looks as good as a bookshelf.
            </p>
          </div>

          <div class="feature-card tilt-card">
            <div class="feature-icon-large" style="--feature-color: #EDB95E">
              <i class="bi bi-bookmark-star"></i>
            </div>
            <h3 class="feature-title">Reading Status Tracking</h3>
            <p class="feature-description">
              Mark books as "To Read" or "Already Read." Filter your library instantly to find exactly what you're looking for.
            </p>
          </div>

          <div class="feature-card tilt-card">
            <div class="feature-icon-large" style="--feature-color: #E57373">
              <i class="bi bi-cloud-check"></i>
            </div>
            <h3 class="feature-title">Cloud Sync Everywhere</h3>
            <p class="feature-description">
              Access your library from any device. Scan on your phone, browse on your tablet, manage on your desktop.
            </p>
          </div>

          <div class="feature-card tilt-card">
            <div class="feature-icon-large" style="--feature-color: #9333EA">
              <i class="bi bi-shield-lock"></i>
            </div>
            <h3 class="feature-title">100% Private & Secure</h3>
            <p class="feature-description">
              Your reading data stays yours. No tracking, no ads, no selling your information. Period.
            </p>
          </div>

          <div class="feature-card tilt-card">
            <div class="feature-icon-large" style="--feature-color: #06B6D4">
              <i class="bi bi-infinity"></i>
            </div>
            <h3 class="feature-title">Unlimited Books</h3>
            <p class="feature-description">
              No limits on how many books you can save. Build a library as vast as your literary ambitions.
            </p>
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
      <div class="cta-background">
        <div class="cta-gradient-orb"></div>
      </div>
      <div class="booklet-container">
        <div class="final-cta-content">
          <div class="cta-icon-animated">
            <div class="icon-circle">
              <i class="bi bi-bookmark-star-fill"></i>
            </div>
<!--            <div class="icon-ring ring-1"></div>-->
<!--            <div class="icon-ring ring-2"></div>-->
<!--            <div class="icon-ring ring-3"></div>-->
          </div>
          
          <h2 class="cta-headline">Ready to Never Forget a Book Again?</h2>
          <p class="cta-subtitle">
            Join fellow readers who've transformed how they discover and collect books.
            <br/>
            <strong>Free forever.</strong> No credit card. No limits.
          </p>
          
          <div class="cta-buttons">
            <router-link
              v-if="!authStore.isAuthenticated"
              to="/signup"
              class="cta-button-final"
            >
              <span class="button-text">Start Building Your Library</span>
              <span class="button-arrow">→</span>
              <span class="button-shine"></span>
            </router-link>
            <router-link
              v-else
              to="/books/add"
              class="cta-button-final"
            >
              <span class="button-text">Scan Your First Book</span>
              <span class="button-arrow">→</span>
              <span class="button-shine"></span>
            </router-link>
          </div>

          <div class="cta-trust-badges">
            <div class="trust-badge">
              <i class="bi bi-shield-check"></i>
              <span>100% Free</span>
            </div>
            <div class="trust-badge">
              <i class="bi bi-lightning-charge"></i>
              <span>Setup in 30s</span>
            </div>
            <div class="trust-badge">
              <i class="bi bi-lock"></i>
              <span>Private & Secure</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="booklet-footer">
      <div class="booklet-container">
<!--        <div class="footer-content">-->
<!--          <div class="footer-brand">-->
<!--            <div class="footer-logo">-->
<!--              <i class="bi bi-book-fill"></i>-->
<!--              <span>BOOKLET</span>-->
<!--            </div>-->
<!--            <p class="footer-tagline">See It. Scan It. Save It.</p>-->
<!--          </div>-->
<!--          <div class="footer-links">-->
<!--            <div class="footer-section">-->
<!--              <h4>Product</h4>-->
<!--              <ul>-->
<!--                <li><router-link to="/books">My Library</router-link></li>-->
<!--                <li><router-link to="/books/add">Add Book</router-link></li>-->
<!--                <li><router-link to="/profile">Profile</router-link></li>-->
<!--              </ul>-->
<!--            </div>-->
<!--            <div class="footer-section">-->
<!--              <h4>Company</h4>-->
<!--              <ul>-->
<!--                <li><a href="#">About</a></li>-->
<!--                <li><a href="#">Privacy</a></li>-->
<!--                <li><a href="#">Terms</a></li>-->
<!--              </ul>-->
<!--            </div>-->
<!--          </div>-->
<!--        </div>-->
        <div class="footer-bottom">
          <p>&copy; 2027 BOOKLET. Built with ❤️ for book lovers everywhere.</p>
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
  background-color: var(--booklet-bg-outer);
  overflow-x: hidden;
}

/* ==========================================
   HERO SECTION - DYNAMIC ENTRANCE
   ========================================== */

.booklet-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
  color: white;
  overflow: hidden;
  padding: 8rem 0 4rem;
}

/* Hero visibility state */
.booklet-hero:not(.hero-visible) .hero-content-wrapper > * {
  opacity: 0;
  transform: translateY(30px);
}

.booklet-hero.hero-visible .hero-content-wrapper > * {
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.hero-background {
  position: absolute;
  inset: 0;
  opacity: 0.6;
}

.hero-pattern {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(circle at 30% 20%, rgba(66, 153, 225, 0.08) 0%, transparent 50%),
    radial-gradient(circle at 70% 60%, rgba(72, 187, 120, 0.08) 0%, transparent 50%),
    radial-gradient(circle at 50% 80%, rgba(237, 185, 94, 0.08) 0%, transparent 50%);
  animation: patternShift 20s ease-in-out infinite;
}

@keyframes patternShift {
  0%, 100% { transform: scale(1) translate(0, 0); }
  50% { transform: scale(1.1) translate(20px, -20px); }
}

/* Gradient orbs with blur */
.gradient-orbs {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: orbFloat 15s ease-in-out infinite;
}

.orb-1 {
  width: 500px;
  height: 500px;
  background: linear-gradient(135deg, #4299E1, #48BB78);
  top: -200px;
  left: -100px;
  animation-delay: 0s;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: linear-gradient(135deg, #EDB95E, #E57373);
  bottom: -150px;
  right: -100px;
  animation-delay: 5s;
}

.orb-3 {
  width: 350px;
  height: 350px;
  background: linear-gradient(135deg, #9333EA, #06B6D4);
  top: 50%;
  right: 10%;
  animation-delay: 10s;
}

@keyframes orbFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}

/* Hero Layout - Clean Split */
.hero-content-wrapper {
  position: relative;
  z-index: 10;
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6rem;
  align-items: center;
}

.hero-content {
  max-width: 600px;
}

/* Brand Name */
.hero-brand {
  margin-bottom: 3rem;
}

.brand-name {
  font-family: var(--booklet-font-serif);
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
}

/* Hero Headline - Clean & Bold */
.hero-headline {
  font-family: var(--booklet-font-serif);
  font-size: 5.5rem;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 2rem;
  letter-spacing: -0.03em;
}

.headline-line {
  display: block;
  color: white;
  margin-bottom: 0.25rem;
}

.gradient-line {
  background: linear-gradient(135deg, #60a5fa 0%, #34d399 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Hero Description */
.hero-description {
  font-size: 1.375rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 3rem;
  max-width: 500px;
  font-weight: 400;
}

/* Fade in up animation */
.fade-in-up {
  opacity: 0;
  animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--delay, 0s);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Hero CTA - Single Button */
.hero-cta-single {
  display: inline-block;
}

.cta-button-hero {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 2.5rem;
  background: white;
  color: var(--booklet-navy);
  border: none;
  border-radius: 100px;
  font-family: var(--booklet-font-sans);
  font-weight: 600;
  font-size: 1.125rem;
  text-decoration: none;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
}

.cta-button-hero:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  color: var(--booklet-navy);
}

.button-text {
  position: relative;
  z-index: 2;
}

.button-arrow {
  position: relative;
  z-index: 2;
  font-size: 1.5rem;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.cta-button-hero:hover .button-arrow {
  transform: translateX(5px);
}

.button-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(66, 153, 225, 0.2),
    transparent
  );
  transition: left 0.6s ease;
}

.cta-button-hero:hover .button-shine {
  left: 100%;
}

/* Hero Visual - Clean Phone Mockup */
.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.phone-mockup-clean {
  position: relative;
  animation: phoneFloat 8s ease-in-out infinite;
}

@keyframes phoneFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

.phone-frame {
  width: 320px;
  height: 640px;
  background: linear-gradient(145deg, #1e293b 0%, #0f172a 100%);
  border-radius: 48px;
  padding: 14px;
  box-shadow: 
    0 30px 80px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.1) inset;
  position: relative;
}

.phone-notch {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 130px;
  height: 30px;
  background: #000;
  border-radius: 0 0 24px 24px;
  z-index: 10;
}

.phone-screen {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #0f172a 0%, #1e293b 100%);
  border-radius: 38px;
  overflow: hidden;
  position: relative;
}

/* Scan Interface */
.scan-interface {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 3.5rem 1.5rem 2.5rem;
}

/* Viewfinder */
.viewfinder {
  width: 200px;
  height: 200px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.corner {
  position: absolute;
  width: 50px;
  height: 50px;
  border: 3px solid #60a5fa;
  z-index: 3;
}

.corner.tl { 
  top: 0; 
  left: 0; 
  border-right: none; 
  border-bottom: none; 
  border-radius: 12px 0 0 0;
}

.corner.tr { 
  top: 0; 
  right: 0; 
  border-left: none; 
  border-bottom: none; 
  border-radius: 0 12px 0 0;
}

.corner.bl { 
  bottom: 0; 
  left: 0; 
  border-right: none; 
  border-top: none; 
  border-radius: 0 0 0 12px;
}

.corner.br { 
  bottom: 0; 
  right: 0; 
  border-left: none; 
  border-top: none; 
  border-radius: 0 0 12px 0;
}

/* Barcode */
.barcode-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  animation: barcodeAppear 0.5s ease-out;
  z-index: 1;
}

@keyframes barcodeAppear {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.barcode {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 0.5rem;
}

.barcode-bar {
  height: 50px;
  background: #000;
  transition: background 0.1s ease;
}

.barcode-bar:nth-child(odd) {
  height: 48px;
}

.isbn-text {
  font-size: 0.75rem;
  font-family: 'Courier New', monospace;
  color: #000;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.scan-beam {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, #60a5fa 30%, #60a5fa 70%, transparent);
  box-shadow: 0 0 20px #60a5fa;
  animation: scanBeam 2.5s ease-in-out infinite;
  z-index: 2;
}

@keyframes scanBeam {
  0%, 100% { 
    top: 0; 
    opacity: 0; 
  }
  10% { 
    opacity: 1; 
  }
  50% { 
    top: 100%; 
    opacity: 1;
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
  padding: 0.875rem;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  animation: cardSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 1s both;
  flex-shrink: 0;
}

@keyframes cardSlideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.book-cover-thumb {
  width: 50px;
  height: 70px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.book-icon {
  font-size: 1.75rem;
}

.book-result-info {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.book-result-title {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #1f2937;
  font-family: var(--booklet-font-serif);
  margin-bottom: 0.375rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.3;
}

.book-result-status {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  color: #48BB78;
  font-weight: 500;
}

.status-dot {
  width: 6px;
  height: 6px;
  background: #48BB78;
  border-radius: 50%;
  animation: dotPulse 1.5s ease-in-out infinite;
}

@keyframes dotPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.3); }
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
   HOW IT WORKS - WORKFLOW CARDS
   ========================================== */

.booklet-how-it-works {
  background-color: var(--booklet-surface-white);
  padding: 6rem 0;
}

.section-header-centered {
  text-align: center;
  margin-bottom: 4rem;
}

.section-eyebrow {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, rgba(66, 153, 225, 0.1), rgba(72, 187, 120, 0.1));
  color: var(--booklet-navy);
  border-radius: 100px;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 1rem;
}

.section-header-centered h2 {
  margin-bottom: 1rem;
}

.workflow-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1100px;
  margin: 0 auto;
}

.workflow-card {
  background: var(--booklet-surface-white);
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius);
  padding: 2.5rem;
  position: relative;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: var(--booklet-shadow);
}

/* Card stack hover effect */
.card-stack-hover {
  transform: translateY(0);
}

.card-stack-hover:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 60px rgba(30, 58, 95, 0.15);
  border-color: var(--booklet-accent-blue);
}

.card-number {
  position: absolute;
  top: -15px;
  right: 20px;
  font-size: 5rem;
  font-weight: 900;
  color: var(--booklet-bg-page);
  font-family: var(--booklet-font-sans);
  line-height: 1;
  z-index: 0;
}

.card-icon-wrapper {
  margin-bottom: 1.5rem;
}

.card-icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--icon-color);
  border-radius: 20px;
  color: white;
  font-size: 2.5rem;
  position: relative;
  z-index: 1;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.icon-pulse {
  animation: iconPulse 3s ease-in-out infinite;
}

@keyframes iconPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.card-title {
  font-family: var(--booklet-font-serif);
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  margin-bottom: 1rem;
}

.card-description {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--booklet-text-body);
  margin-bottom: 1.5rem;
}

.card-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  padding: 0.375rem 0.875rem;
  background: var(--booklet-bg-page);
  border-radius: 100px;
  font-size: 0.8125rem;
  color: var(--booklet-text-muted);
  font-weight: 500;
}

.card-feature {
  display: flex;
  justify-content: center;
}

.feature-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 100px;
  font-size: 0.875rem;
  font-weight: 600;
}

.feature-badge.success {
  background: rgba(72, 187, 120, 0.1);
  color: var(--booklet-accent-green);
}

/* ==========================================
   FEATURES SECTION
   ========================================== */

.booklet-features {
  background-color: var(--booklet-bg-page);
  padding: 6rem 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  background: var(--booklet-surface-white);
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius);
  padding: 2.5rem;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: var(--booklet-shadow);
}

/* 3D tilt effect */
.tilt-card {
  transform-style: preserve-3d;
  perspective: 1000px;
}

.tilt-card:hover {
  transform: translateY(-8px) rotateX(5deg) rotateY(-5deg);
  box-shadow: 0 25px 70px rgba(30, 58, 95, 0.2);
}

.feature-icon-large {
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--feature-color);
  border-radius: 16px;
  color: white;
  font-size: 2rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transition: transform 0.3s ease;
}

.feature-card:hover .feature-icon-large {
  transform: scale(1.1) rotate(5deg);
}

.feature-title {
  font-family: var(--booklet-font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  margin-bottom: 1rem;
}

.feature-description {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--booklet-text-body);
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

.booklet-final-cta {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  padding: 8rem 0;
  position: relative;
  overflow: hidden;
}

.cta-background {
  position: absolute;
  inset: 0;
  opacity: 0.6;
}

.cta-gradient-orb {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4299E1, #48BB78);
  filter: blur(100px);
  opacity: 0.3;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: orbPulse 8s ease-in-out infinite;
}

@keyframes orbPulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.2); }
}

.final-cta-content {
  position: relative;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  color: white;
  z-index: 10;
}

.cta-icon-animated {
  position: relative;
  display: inline-block;
  margin-bottom: 2.5rem;
}

.icon-circle {
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4299E1, #48BB78);
  border-radius: 50%;
  color: white;
  font-size: 3rem;
  position: relative;
  z-index: 2;
  animation: iconBounce 3s ease-in-out infinite;
}

@keyframes iconBounce {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-10px) scale(1.05); }
}

.icon-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 2px solid rgba(66, 153, 225, 0.3);
  border-radius: 50%;
  animation: ringExpand 3s ease-out infinite;
}

.ring-1 {
  width: 100px;
  height: 100px;
  animation-delay: 0s;
}

.ring-2 {
  width: 100px;
  height: 100px;
  animation-delay: 1s;
}

.ring-3 {
  width: 100px;
  height: 100px;
  animation-delay: 2s;
}

@keyframes ringExpand {
  0% {
    width: 100px;
    height: 100px;
    opacity: 1;
  }
  100% {
    width: 180px;
    height: 180px;
    opacity: 0;
  }
}

.cta-headline {
  font-family: var(--booklet-font-serif);
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.cta-subtitle {
  font-size: 1.25rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 2.5rem;
}

.cta-subtitle strong {
  color: #34d399;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  margin-bottom: 2.5rem;
}

.cta-button-final {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 2.5rem;
  background: white;
  color: var(--booklet-navy);
  border: none;
  border-radius: 100px;
  font-family: var(--booklet-font-sans);
  font-weight: 600;
  font-size: 1.125rem;
  text-decoration: none;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.cta-button-final:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  color: var(--booklet-navy);
}

.cta-button-final .button-text {
  position: relative;
  z-index: 2;
}

.cta-button-final .button-arrow {
  position: relative;
  z-index: 2;
  font-size: 1.5rem;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.cta-button-final:hover .button-arrow {
  transform: translateX(5px);
}

.cta-button-final .button-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(66, 153, 225, 0.2),
    transparent
  );
  transition: left 0.6s ease;
}

.cta-button-final:hover .button-shine {
  left: 100%;
}

.cta-trust-badges {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.trust-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9375rem;
  font-weight: 500;
}

.trust-badge i {
  font-size: 1.25rem;
  color: #34d399;
}

/* ==========================================
   FOOTER
   ========================================== */

.booklet-footer {
  background: var(--booklet-text-dark);
  color: rgba(255, 255, 255, 0.7);
  padding: 4rem 0 2rem;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 4rem;
  margin-bottom: 3rem;
}

.footer-brand {
  max-width: 300px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-family: var(--booklet-font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: white;
  margin-bottom: 1rem;
}

.footer-logo i {
  font-size: 1.75rem;
  color: #4299E1;
}

.footer-tagline {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9375rem;
  font-style: italic;
}

.footer-section h4 {
  color: white;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 1rem;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section ul li {
  margin-bottom: 0.75rem;
}

.footer-section a {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 0.9375rem;
  transition: color 0.2s ease;
}

.footer-section a:hover {
  color: white;
}

.footer-bottom {
  text-align: center;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-bottom p {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.875rem;
  margin: 0;
}

/* ==========================================
   RESPONSIVE DESIGN
   ========================================== */

/* Tablet - Large (992px and below) */
@media (max-width: 992px) {
  .booklet-hero {
    padding: 6rem 0 4rem;
  }

  .hero-content-wrapper {
    grid-template-columns: 1fr;
    gap: 4rem;
  }

  .hero-content {
    max-width: 100%;
    text-align: center;
    margin: 0 auto;
  }

  .hero-brand {
    text-align: center;
  }

  .hero-headline {
    font-size: 4rem;
  }

  .hero-description {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }

  .hero-cta-single {
    text-align: center;
  }

  .phone-mockup-clean {
    transform: scale(0.9);
  }

  .workflow-cards {
    grid-template-columns: 1fr;
    max-width: 600px;
  }

  .features-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }

  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

/* Tablet - Small (768px and below) */
@media (max-width: 768px) {
  .booklet-hero {
    padding: 4rem 0 3rem;
  }

  .hero-brand {
    margin-bottom: 2rem;
  }

  .brand-name {
    font-size: 1rem;
  }

  .hero-headline {
    font-size: 3rem;
  }

  .hero-description {
    font-size: 1.125rem;
    margin-bottom: 2rem;
  }

  .cta-button-hero {
    padding: 1rem 2rem;
    font-size: 1rem;
  }

  .phone-frame {
    width: 280px;
    height: 560px;
  }

  .phone-notch {
    width: 110px;
    height: 26px;
  }

  .viewfinder {
    width: 160px;
    height: 160px;
  }

  .corner {
    width: 40px;
    height: 40px;
  }

  .barcode-wrapper {
    padding: 0.75rem;
  }

  .barcode {
    padding: 0.375rem;
  }

  .barcode-bar {
    height: 40px;
  }

  .barcode-bar:nth-child(odd) {
    height: 38px;
  }

  .isbn-text {
    font-size: 0.6875rem;
  }

  .book-result-card {
    padding: 0.75rem;
    gap: 0.625rem;
  }

  .book-cover-thumb {
    width: 45px;
    height: 63px;
  }

  .book-icon {
    font-size: 1.5rem;
  }

  .book-result-title {
    font-size: 0.75rem;
  }

  .book-result-status {
    font-size: 0.6875rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .stat-number {
    font-size: 3rem;
  }

  .section-header-centered {
    margin-bottom: 3rem;
  }

  .booklet-how-it-works,
  .booklet-features,
  .booklet-scenarios {
    padding: 4rem 0;
  }

  .workflow-cards,
  .features-grid,
  .scenarios-grid {
    gap: 1.5rem;
  }

  .cta-headline {
    font-size: 2.25rem;
  }

  .cta-subtitle {
    font-size: 1.125rem;
  }

  .booklet-final-cta {
    padding: 5rem 0;
  }

  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer-brand {
    grid-column: 1;
  }
}

/* Mobile - Large (640px and below) */
@media (max-width: 640px) {
  .booklet-hero {
    padding: 3rem 0 2rem;
  }

  .hero-brand {
    margin-bottom: 1.5rem;
  }

  .brand-name {
    font-size: 0.9375rem;
  }

  .hero-headline {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
  }

  .headline-line {
    margin-bottom: 0.125rem;
  }

  .hero-description {
    font-size: 1rem;
    margin-bottom: 2rem;
  }

  .cta-button-hero {
    padding: 1rem 1.75rem;
    font-size: 0.9375rem;
    width: 100%;
    justify-content: center;
  }

  .cta-button-final {
    padding: 1rem 2rem;
    font-size: 1rem;
    width: 100%;
    justify-content: center;
  }

  .phone-mockup-clean {
    transform: scale(0.8);
  }

  .scan-interface {
    padding: 2.5rem 1rem 2rem;
  }

  .viewfinder {
    width: 140px;
    height: 140px;
  }

  .corner {
    width: 35px;
    height: 35px;
  }

  .barcode-wrapper {
    padding: 0.5rem;
  }

  .barcode {
    padding: 0.25rem;
  }

  .barcode-bar {
    height: 32px;
    gap: 1px;
  }

  .barcode-bar:nth-child(odd) {
    height: 30px;
  }

  .isbn-text {
    font-size: 0.625rem;
  }

  .book-result-card {
    padding: 0.625rem;
    gap: 0.5rem;
  }

  .book-cover-thumb {
    width: 40px;
    height: 56px;
  }

  .book-icon {
    font-size: 1.25rem;
  }

  .book-result-title {
    font-size: 0.6875rem;
    margin-bottom: 0.25rem;
  }

  .book-result-status {
    font-size: 0.625rem;
    gap: 0.25rem;
  }

  .status-dot {
    width: 5px;
    height: 5px;
  }

  .stats-counter {
    padding: 3rem 0;
  }

  .stat-number {
    font-size: 2.5rem;
  }

  .card-number {
    font-size: 3.5rem;
    top: -10px;
    right: 15px;
  }

  .card-icon {
    width: 60px;
    height: 60px;
    font-size: 2rem;
  }

  .card-title {
    font-size: 1.5rem;
  }

  .feature-icon-large {
    width: 60px;
    height: 60px;
    font-size: 1.75rem;
  }

  .feature-title {
    font-size: 1.25rem;
  }

  .scenario-card::before {
    font-size: 6rem;
  }

  .scenario-emoji {
    font-size: 2.5rem;
  }

  .cta-headline {
    font-size: 1.875rem;
  }

  .cta-subtitle {
    font-size: 1rem;
  }

  .cta-buttons {
    flex-direction: column;
    width: 100%;
  }

  .cta-button {
    width: 100%;
  }

  .cta-trust-badges {
    flex-direction: column;
    gap: 1rem;
  }

  .icon-circle {
    width: 80px;
    height: 80px;
    font-size: 2.5rem;
  }

  .footer-logo {
    font-size: 1.25rem;
  }
}

/* Mobile - Small (480px and below) */
@media (max-width: 480px) {
  .booklet-container {
    padding: 0 1rem;
  }

  .booklet-hero {
    padding: 2rem 0 1.5rem;
  }

  .hero-headline {
    font-size: 2rem;
  }

  .hero-description {
    font-size: 0.9375rem;
  }

  .orb-1,
  .orb-2,
  .orb-3 {
    width: 250px;
    height: 250px;
  }

  .phone-mockup-clean {
    transform: scale(0.7);
  }

  .phone-frame {
    width: 240px;
    height: 480px;
  }

  .scan-interface {
    padding: 2rem 0.75rem 1.5rem;
  }

  .viewfinder {
    width: 120px;
    height: 120px;
  }

  .corner {
    width: 30px;
    height: 30px;
    border-width: 2px;
  }

  .barcode-wrapper {
    padding: 0.375rem;
  }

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

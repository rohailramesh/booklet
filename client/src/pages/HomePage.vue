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
  <div class="home min-vh-100 booklet-bg-cream d-flex flex-column">

    <!-- Hero Section -->
    <section class="hero flex-grow-1 d-flex align-items-center py-5">
      <div class="container">
        <div class="row align-items-center justify-content-center text-center text-lg-start">
          <div class="col-lg-6">
            <p class="mb-3" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">
              Good day, reader
            </p>
            <h1 class="booklet-font-serif mb-4" style="font-size: 3rem; font-weight: 600; color: var(--booklet-ink); line-height: 1.2;">
              A little space for all the stories you love
            </h1>
            <p class="lead mb-5" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">
              Spot a book in the shop? Scan it instantly. Build your personal library and never forget a story that caught your eye.
            </p>

            <div
              class="d-flex flex-column flex-sm-row gap-4 justify-content-center justify-content-lg-start stagger-fade"
            >
              <router-link
                v-if="!authStore.isAuthenticated"
                to="/signup"
                class="btn btn-primary btn-lg px-5 py-3 shadow-lg pulse-btn"
              >
                <i class="bi bi-upc-scan me-2"></i>Start Scanning Free
              </router-link>
              <router-link
                v-else
                to="/books/add"
                class="btn btn-success btn-lg px-5 py-3 shadow-lg pulse-btn"
              >
                <i class="bi bi-camera me-2"></i>Scan a Book Now
              </router-link>

              <router-link
                v-if="authStore.isAuthenticated"
                to="/books"
                class="btn btn-outline-primary btn-lg px-5 py-3"
              >
                <i class="bi bi-collection me-2"></i>My Library
              </router-link>
            </div>
          </div>

          <div class="col-lg-6 mt-5 mt-lg-0 text-center">
            <div class="booklet-card" style="background-color: var(--booklet-seaglass-light); padding: 3rem 2rem;">
              <i class="bi bi-book" style="font-size: 8rem; color: var(--booklet-ocean); opacity: 0.3;"></i>
              <p class="mt-4 mb-0 booklet-font-serif" style="color: var(--booklet-ink-light); font-size: 1.25rem; font-style: italic;">
                "Every little library starts somewhere"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="py-5" style="background-color: var(--booklet-cream-light);">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="booklet-font-serif mb-3" style="font-size: 2.5rem; color: var(--booklet-ink);">
            From bookshop to your shelf
          </h2>
          <p style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">
            Three simple steps to never forget a book again
          </p>
        </div>
        
        <div class="row g-4 text-center">
          <div class="col-md-4">
            <div class="p-4">
              <div class="mb-3" style="width: 80px; height: 80px; margin: 0 auto; background-color: rgba(85, 127, 145, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                <i class="bi bi-eye" style="font-size: 2.5rem; color: var(--booklet-ocean);"></i>
              </div>
              <h4 class="booklet-font-serif mb-3" style="color: var(--booklet-ink);">Spot a book</h4>
              <p style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">
                Browsing in a bookshop and something catches your eye
              </p>
            </div>
          </div>
          
          <div class="col-md-4">
            <div class="p-4">
              <div class="mb-3" style="width: 80px; height: 80px; margin: 0 auto; background-color: rgba(169, 185, 160, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                <i class="bi bi-upc-scan" style="font-size: 2.5rem; color: var(--booklet-sage-dark);"></i>
              </div>
              <h4 class="booklet-font-serif mb-3" style="color: var(--booklet-ink);">Scan the barcode</h4>
              <p style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">
                Open BOOKLET and scan — no typing needed
              </p>
            </div>
          </div>
          
          <div class="col-md-4">
            <div class="p-4">
              <div class="mb-3" style="width: 80px; height: 80px; margin: 0 auto; background-color: rgba(216, 170, 163, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                <i class="bi bi-bookmark-heart" style="font-size: 2.5rem; color: var(--booklet-rose);"></i>
              </div>
              <h4 class="booklet-font-serif mb-3" style="color: var(--booklet-ink);">Save to your library</h4>
              <p style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">
                Beautiful covers and all your stories in one place
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  background: linear-gradient(145deg, #f8f9fa 0%, #e9ecef 100%);
}

/* Floating Books */
.bg-animation {
  z-index: 1;
}
.floating-icon {
  position: absolute;
  animation: drift linear infinite;
  animation-delay: var(--delay);
  animation-duration: var(--duration);
  left: var(--start-x);
  top: -10vh;
}
@keyframes drift {
  0% {
    transform: translateY(0) rotate(0) translateX(0);
    opacity: 0;
  }
  15% {
    opacity: 0.1;
  }
  85% {
    opacity: 0.1;
  }
  100% {
    transform: translateY(120vh) rotate(var(--rotate)) translateX(var(--end-x));
    opacity: 0;
  }
}

/* Text Gradient */
.text-gradient {
  background: linear-gradient(90deg, #0d6efd, #20c997);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Stagger Fade */
.stagger-fade {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 1.2s ease, transform 1.2s ease;
}
.stagger-fade.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Pulse Button */
.pulse-btn {
  animation: pulse 2s infinite;
}
@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(13, 110, 253, 0.4);
  }
  70% {
    box-shadow: 0 0 0 12px rgba(13, 110, 253, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(13, 110, 253, 0);
  }
}

/* Hero Image Scene */
.scene {
  perspective: 1200px;
}
.hero-img {
  max-width: 100%;
  height: auto;
  transform: rotateY(-12deg);
  transition: transform 0.8s ease;
}
.scene:hover .hero-img {
  transform: rotateY(-4deg) scale(1.04);
}
.badge-float {
  bottom: -20px;
  right: 20px;
  padding: 0.8rem 1.4rem;
  font-size: 1rem;
  border-radius: 50px;
  animation: bounce 2.5s infinite;
}
@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Images */
img {
  transition: transform 0.3s ease;
}
img:hover {
  transform: scale(1.03);
}

/* Wave */
.wave svg {
  display: block;
  height: 100px;
  width: 100%;
}
</style>

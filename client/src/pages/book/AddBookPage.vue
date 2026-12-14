<script setup lang="ts">
import { ref, watch } from 'vue'
import { StreamBarcodeReader } from '@teckel/vue-barcode-reader'
import { useBookStore } from '@/stores/book'
import { useRouter } from 'vue-router'
import BookCover from '@/components/BookCover.vue'

const bookStore = useBookStore()
const router = useRouter()

// Scanner state
const manualInputRef = ref<HTMLInputElement | null>(null)
const manualISBN = ref('')
const pendingISBN = ref<string | null>(null)
const hasScanned = ref(false)

// Book preview
const bookTitle = ref('')
const authorName = ref('')
const coverUrl = ref('')
const readingStatus = ref<'to-read' | 'read'>('to-read')

// UI states
const loading = ref(false)
const lookupError = ref('')
const saveError = ref('')
const scannedCode = ref<string | null>(null)
const scannerLoaded = ref(false)

const mode = ref<'scan' | 'manual'>('scan')

// const OL_USER_AGENT = 'BOOKLET/1.0 (contact: rohailramesh@hotmail.com)'

// const fetchFromOpenLibrary = async (url: string) => {
//   return fetch(url, {
//     headers: { 'User-Agent': OL_USER_AGENT }
//   })
// }
const fetchFromOpenLibrary = async (url: string) => {
  return fetch(url)
}
const isValidISBN = (value: string) => {
  const digits = value.replace(/[^0-9X]/gi, '')
  if (digits.length !== 13) return false
  let sum = 0
  for (let i = 0; i < 12; i++) sum += Number(digits[i]) * (i % 2 === 0 ? 1 : 3)
  return (10 - (sum % 10)) % 10 === Number(digits[12])
}

const validateManualISBN = () => {
  const trimmed = manualISBN.value?.trim()
  if (trimmed && !isValidISBN(trimmed)) return 'Invalid ISBN-13 format'
  return ''
}

const lookupAndPreviewBook = async (isbn: string) => {
  pendingISBN.value = isbn
  loading.value = true
  lookupError.value = ''
  saveError.value = ''
  bookTitle.value = ''
  authorName.value = ''
  coverUrl.value = ''

  try {
    const isbnRes = await fetchFromOpenLibrary(`https://openlibrary.org/isbn/${isbn}.json`)
    if (!isbnRes.ok) throw new Error('Book not found on Open Library')
    const isbnData = await isbnRes.json()
    bookTitle.value = isbnData.title || 'Untitled Book'

    let authorKey: string | null = null

    if (isbnData.works?.[0]?.key) {
      const workRes = await fetchFromOpenLibrary(
        `https://openlibrary.org${isbnData.works[0].key}.json`
      )
      if (workRes.ok) {
        const workData = await workRes.json()
        authorKey = workData.authors?.[0]?.author?.key || null
      }
    }

    if (!authorKey && isbnData.authors?.[0]?.key) {
      authorKey = isbnData.authors[0].key
    }

    if (authorKey) {
      try {
        const authorRes = await fetchFromOpenLibrary(`https://openlibrary.org${authorKey}.json`)
        if (authorRes.ok) {
          const authorData = await authorRes.json()
          authorName.value = authorData.name || 'Unknown Author'
        }
      } catch {
        authorName.value = 'Unknown Author'
      }
    } else {
      authorName.value = 'Unknown Author'
    }

    try {
      const coverRes = await fetch(`https://bookcover.longitood.com/bookcover/${isbn}`)
      if (coverRes.ok) {
        const { url } = await coverRes.json()
        coverUrl.value = url || ''
      }
    } catch {
      coverUrl.value = `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`
    }
  } catch (e: any) {
    lookupError.value = 'We couldn\'t find this book. Please check the ISBN and try again, or enter the details manually.'
  } finally {
    loading.value = false
  }
}

const saveBook = async () => {
  if (!pendingISBN.value || !bookTitle.value) return

  saveError.value = ''
  loading.value = true

  try {
    await bookStore.addBook({
      isbn: pendingISBN.value,
      title: bookTitle.value,
      author: authorName.value || undefined,
      coverUrl: coverUrl.value || undefined,
      readingStatus: readingStatus.value
    })
    router.push('/books')
  } catch (err: any) {
    // Check for duplicate book error
    const errorMsg = err.message || ''
    if (err.status === 409 || errorMsg.toLowerCase().includes('already') || errorMsg.toLowerCase().includes('duplicate')) {
      lookupError.value = 'This book is already in your library!'
    } else {
      // Error is already user-friendly from the store
      saveError.value = errorMsg || 'Unable to save book. Please try again.'
    }
  } finally {
    loading.value = false
  }
}

const cancelPreview = () => {
  pendingISBN.value = null
  bookTitle.value = ''
  authorName.value = ''
  coverUrl.value = ''
  readingStatus.value = 'to-read'
  lookupError.value = ''
  saveError.value = ''
  scannedCode.value = null
  hasScanned.value = false
}

const submitManual = () => {
  const trimmed = manualISBN.value.trim()
  if (validateManualISBN() || !trimmed) return
  lookupAndPreviewBook(trimmed)
  manualISBN.value = ''
}

// Reset scanner on error
const resetScanner = () => {
  scannedCode.value = null
  lookupError.value = ''
}

// Watch for scanned barcode and process it
watch(scannedCode, (code) => {
  if (!code || hasScanned.value) return

  const isbn = code.trim()
  if (isValidISBN(isbn)) {
    hasScanned.value = true
    lookupAndPreviewBook(isbn)
  } else {
    lookupError.value = 'Scanned code is not a valid ISBN-13'
  }
})
</script>

<template>
  <div class="booklet-add-book-page">
    <div class="booklet-container-narrow">
      <div class="add-book-container">
        <div class="add-book-header">
          <h1 class="add-book-heading">Add a New Book</h1>
          <p class="add-book-subtitle">Scan a barcode or enter ISBN manually to add to your library</p>
        </div>

        <div class="mode-switcher">
          <button
            class="mode-btn"
            :class="{ active: mode === 'scan' }"
            @click="mode = 'scan'"
          >
            <i class="bi bi-upc-scan"></i>
            <span>Scan Barcode</span>
          </button>
          <button
            class="mode-btn"
            :class="{ active: mode === 'manual' }"
            @click="mode = 'manual'"
          >
            <i class="bi bi-keyboard"></i>
            <span>Manual Entry</span>
          </button>
        </div>

        <!-- Scan Mode -->
        <div v-if="mode === 'scan' && !pendingISBN" class="scan-section">
          <div class="scanner-wrapper">
            <StreamBarcodeReader
              no-front-cameras
              landscape
              :msBetweenDecoding="300"
              @decode="(text: string) => (scannedCode = text)"
              @loaded="scannerLoaded = true"
            />

            <!-- Loading overlay -->
            <div v-if="!scannerLoaded" class="overlay loading">
              <div class="spinner-border text-light" role="status"></div>
              <p class="mt-2 text-light">Loading camera...</p>
            </div>

            <!-- Brief scanned code display -->
            <div v-if="scannedCode && !pendingISBN && !lookupError" class="overlay result">
              <div class="result-box">
                Scanned: <strong>{{ scannedCode }}</strong>
              </div>
            </div>

            <!-- Error overlay -->
            <div v-if="lookupError && !loading" class="overlay error">
              <div class="alert alert-warning mb-3">{{ lookupError }}</div>
              <button class="btn btn-light" @click="resetScanner">Try Again</button>
            </div>
          </div>
          <p class="scan-hint">Point your camera at the barcode on the back of the book</p>
          <p class="scan-hint">Allow a moment for scanner to focus please</p>
        </div>

        <!-- Manual Mode -->
        <div v-if="mode === 'manual' && !pendingISBN" class="manual-section">
          <div class="manual-input-group">
            <label class="manual-label">Enter ISBN-13</label>
            <input
              ref="manualInputRef"
              v-model="manualISBN"
              type="text"
              class="manual-input"
              placeholder="e.g. 9780143105985"
              @keyup.enter="submitManual"
            />
            <div v-if="validateManualISBN()" class="manual-error">
              {{ validateManualISBN() }}
            </div>
          </div>
          <button
            class="booklet-btn booklet-btn-primary booklet-btn-lg"
            style="width: 100%;"
            @click="submitManual"
            :disabled="!!validateManualISBN() || !manualISBN.trim() || loading"
          >
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            Lookup Book
          </button>
        </div>

        <!-- Book Preview -->
        <div v-if="pendingISBN && !loading" class="book-preview">
          <div class="preview-card">
            <div class="preview-header">
              <i class="bi bi-check-circle-fill"></i>
              <h3>Book Found!</h3>
            </div>

            <div class="preview-content">
              <BookCover
                v-if="pendingISBN"
                :isbn="pendingISBN"
                :initial-url="coverUrl"
                alt="Book cover"
                width="140px"
                height="210px"
                eager
                class="preview-cover"
              />
              <div class="preview-info">
                <h4 class="preview-title">{{ bookTitle }}</h4>
                <p class="preview-author">{{ authorName || 'Unknown Author' }}</p>
                <p class="preview-isbn"><strong>ISBN:</strong> {{ pendingISBN }}</p>
              </div>
            </div>

            <div v-if="lookupError.includes('already in your library')" class="duplicate-notice">
              <p class="duplicate-text">✓ This book is already in your library!</p>
              <div class="preview-actions">
                <router-link to="/books" class="booklet-btn booklet-btn-primary">
                  View Library
                </router-link>
                <button class="booklet-btn booklet-btn-secondary" @click="cancelPreview">
                  Scan Another
                </button>
              </div>
            </div>
            <div v-else>
              <div v-if="lookupError" class="preview-alert error">{{ lookupError }}</div>
              <div v-if="saveError" class="preview-alert error">{{ saveError }}</div>
              
              <!-- Reading Status Selector -->
              <div class="status-selector">
                <label class="status-label">Reading Status</label>
                <div class="status-select-wrapper">
                  <select v-model="readingStatus" class="status-select">
                    <option value="to-read">To Read</option>
                    <option value="read">Already Read</option>
                  </select>
                  <i class="bi bi-chevron-down status-chevron"></i>
                </div>
              </div>

              <div class="preview-actions">
                <button
                  class="booklet-btn booklet-btn-primary"
                  @click="saveBook"
                  :disabled="loading"
                >
                  <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                  Save to My Library
                </button>
                <button class="booklet-btn booklet-btn-outline" @click="cancelPreview">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Loading during lookup -->
        <div v-if="loading && pendingISBN" class="loading-state">
          <div class="spinner-border" style="color: var(--booklet-navy); width: 3rem; height: 3rem;"></div>
          <p class="booklet-body mt-3">Looking up book details...</p>
        </div>

        <div class="back-link">
          <router-link to="/books" class="booklet-body-sm" style="color: var(--booklet-text-muted);">
            ← Back to My Library
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* BOOKLET Add Book Page */
.booklet-add-book-page {
  position: relative;
  min-height: 100vh;
  background: var(--booklet-bg-ivory);
  padding: 3rem 0 5rem;
  overflow: hidden;
}

/* Add same background as hero */
.booklet-add-book-page::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600&q=80') center/cover;
  opacity: 0;
  animation: bgFadeIn 1.2s ease-out 0.2s forwards;
  z-index: 1;
}

.booklet-add-book-page::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, 
    rgba(255, 255, 255, 0.82) 0%, 
    rgba(250, 247, 242, 0.85) 50%, 
    rgba(250, 247, 242, 0.88) 100%);
  z-index: 2;
}

[data-theme="dark"] .booklet-add-book-page::after {
  background: linear-gradient(to bottom, 
    rgba(15, 18, 16, 0.85) 0%, 
    rgba(15, 18, 16, 0.88) 50%, 
    rgba(15, 18, 16, 0.92) 100%);
}

@keyframes bgFadeIn {
  to { opacity: 1; }
}

.booklet-add-book-page > .booklet-container-narrow {
  position: relative;
  z-index: 10;
}

.add-book-container {
  background-color: var(--booklet-surface-white);
  border-radius: var(--booklet-radius);
  padding: 3rem;
  box-shadow: var(--booklet-shadow);
  border: 1px solid var(--booklet-border);
}

.add-book-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.add-book-heading {
  font-family: var(--booklet-font-serif);
  font-size: 2.25rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--booklet-text-dark);
  margin-bottom: 0.75rem;
  letter-spacing: -0.015em;
}

.add-book-subtitle {
  font-size: 1rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
  font-family: var(--booklet-font-sans);
  margin: 0;
}

/* Mode Switcher */
.mode-switcher {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2.5rem;
  padding: 0.5rem;
  background-color: var(--booklet-bg-page);
  border-radius: var(--booklet-radius-md);
}

.mode-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.25rem 1rem;
  background-color: transparent;
  border: 2px solid transparent;
  border-radius: var(--booklet-radius-sm);
  color: var(--booklet-text-body);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--booklet-font-sans);
}

.mode-btn i {
  font-size: 2rem;
}

.mode-btn:hover {
  background-color: var(--booklet-surface-white);
  color: var(--booklet-green);
}

.mode-btn.active {
  background-color: var(--booklet-surface-white);
  border-color: var(--booklet-green);
  color: var(--booklet-green);
  box-shadow: var(--booklet-shadow-sm);
}

/* Scan Section */
.scan-section {
  animation: fadeIn 0.3s ease;
}

.scanner-wrapper {
  position: relative;
  width: 100%;
  height: 450px;
  background: #000;
  border-radius: var(--booklet-radius);
  overflow: hidden;
  box-shadow: var(--booklet-shadow-md);
  margin-bottom: 1rem;
}

.scanner-wrapper :deep(video) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.75);
  color: white;
  padding: 2rem;
  text-align: center;
}

.result-box {
  background: rgba(72, 187, 120, 0.95);
  padding: 1.25rem 2rem;
  border-radius: var(--booklet-radius-md);
  font-size: 1.25rem;
  font-weight: 600;
}

.scan-hint {
  text-align: center;
  color: var(--booklet-text-muted);
  font-size: 0.9375rem;
}

/* Manual Section */
.manual-section {
  animation: fadeIn 0.3s ease;
}

.manual-input-group {
  margin-bottom: 1.5rem;
}

.manual-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  font-family: var(--booklet-font-sans);
}

.manual-input {
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid var(--booklet-border);
  border-radius: var(--booklet-radius-sm);
  font-size: 1.125rem;
  font-family: var(--booklet-font-sans);
  transition: all 0.2s ease;
}

.manual-input:focus {
  outline: none;
  border-color: var(--booklet-green);
  box-shadow: 0 0 0 3px rgba(92, 116, 87, 0.1);
}

.manual-error {
  margin-top: 0.5rem;
  color: var(--booklet-accent-red);
  font-size: 0.875rem;
}

/* Book Preview */
.book-preview {
  margin-top: 2rem;
  animation: fadeIn 0.4s ease;
}

.preview-card {
  background-color: var(--booklet-slate-bg);
  border-radius: var(--booklet-radius);
  padding: 2.5rem;
  border: 1px solid var(--booklet-slate-lighter);
}

.preview-header {
  text-align: center;
  margin-bottom: 2rem;
}

.preview-header i {
  font-size: 3.5rem;
  color: var(--booklet-accent-green);
  margin-bottom: 0.75rem;
}

.preview-header h3 {
  font-family: var(--booklet-font-serif);
  font-size: 1.75rem;
  color: var(--booklet-text-dark);
  margin: 0;
}

.preview-content {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  justify-content: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.preview-cover {
  border-radius: var(--booklet-radius-sm);
  box-shadow: var(--booklet-shadow-md);
}

.preview-info {
  flex: 1;
  min-width: 250px;
}

.preview-title {
  font-family: var(--booklet-font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  margin-bottom: 0.5rem;
}

.preview-author {
  font-size: 1.125rem;
  color: var(--booklet-text-body);
  margin-bottom: 0.75rem;
}

.preview-isbn {
  font-size: 0.9375rem;
  color: var(--booklet-text-muted);
}

.duplicate-notice {
  text-align: center;
  padding: 1.5rem;
  background-color: rgba(66, 153, 225, 0.1);
  border-radius: var(--booklet-radius-sm);
  margin-bottom: 1.5rem;
}

.duplicate-text {
  font-size: 1.25rem;
  color: var(--booklet-accent-blue);
  font-weight: 500;
  margin-bottom: 1rem;
}

.preview-alert {
  padding: 1rem;
  border-radius: var(--booklet-radius-sm);
  margin-bottom: 1rem;
}

.preview-alert.error {
  background-color: rgba(229, 115, 115, 0.1);
  color: var(--booklet-accent-red);
}

.status-selector {
  margin-bottom: 1.5rem;
}

.status-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  font-family: var(--booklet-font-sans);
}

/* Status Select Wrapper - Makes dropdown more obvious */
.status-select-wrapper {
  position: relative;
}

.status-select {
  width: 100%;
  padding: 0.75rem 2.5rem 0.75rem 1rem; /* Extra padding for chevron */
  border: 2px solid var(--booklet-border);
  border-radius: var(--booklet-radius-sm);
  background-color: var(--booklet-surface-white);
  color: var(--booklet-text-body);
  font-family: var(--booklet-font-sans);
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  appearance: none; /* Remove default dropdown arrow */
  -webkit-appearance: none;
  -moz-appearance: none;
}

.status-select:hover {
  border-color: var(--booklet-border-dark);
  background-color: var(--booklet-bg-page);
}

.status-select:focus {
  outline: none;
  border-color: var(--booklet-green);
  box-shadow: 0 0 0 3px rgba(92, 116, 87, 0.1);
  background-color: var(--booklet-surface-white);
}

/* Chevron Icon */
.status-chevron {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.875rem;
  color: var(--booklet-text-muted);
  pointer-events: none; /* Allows clicks to pass through to select */
  transition: all 0.2s ease;
}

.status-select-wrapper:hover .status-chevron {
  color: var(--booklet-text-body);
}

/* Rotate chevron when select is focused/active */
.status-select:focus ~ .status-chevron {
  transform: translateY(-50%) rotate(180deg);
  color: var(--booklet-green);
}

.preview-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.preview-actions .booklet-btn {
  flex: 1;
  min-width: 150px;
}

/* Loading State */
.loading-state {
  text-align: center;
  padding: 4rem 2rem;
}

/* Back Link */
.back-link {
  text-align: center;
  margin-top: 3rem;
}

.back-link a {
  text-decoration: none;
  transition: color 0.2s ease;
}

.back-link a:hover {
  color: var(--booklet-green) !important;
}

/* Animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .booklet-add-book-page {
    padding: 2rem 0 3rem;
  }

  .add-book-container {
    padding: 2rem 1.5rem;
  }

  .scanner-wrapper {
    height: 350px;
  }

  .preview-card {
    padding: 1.75rem;
  }

  .preview-content {
    flex-direction: column;
    align-items: center;
  }

  .preview-info {
    text-align: center;
  }

  .mode-switcher {
    gap: 0.5rem;
  }

  .mode-btn {
    padding: 1rem 0.75rem;
  }

  .mode-btn i {
    font-size: 1.75rem;
  }
}
</style>

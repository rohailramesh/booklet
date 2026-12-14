<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useBookStore } from '@/stores/book'
import type { IBook } from '@/stores/types'
import BookCover from '@/components/BookCover.vue'
import FeedbackForm from '@/components/FeedbackForm.vue'

const bookStore = useBookStore()

// Filter state
const filterStatus = ref<'all' | 'to-read' | 'read'>('all')
const searchQuery = ref('')

// Filtered books based on status and search
const filteredBooks = computed(() => {
  let books = bookStore.books

  // Filter by status
  if (filterStatus.value !== 'all') {
    books = books.filter((book) => book.readingStatus === filterStatus.value)
  }

  // Filter by search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim()
    books = books.filter((book) => {
      const title = book.title?.toLowerCase() || ''
      const author = book.author?.toLowerCase() || ''
      const isbn = book.isbn?.toLowerCase() || ''
      return title.includes(query) || author.includes(query) || isbn.includes(query)
    })
  }

  return books
})

// For delete confirmation modal
const bookToDelete = ref<any>(null) // Holds the book object we're considering deleting
const isDeleting = ref(false)

// Open confirmation modal
const confirmDelete = (book: any) => {
  bookToDelete.value = book
}

// Actually perform the delete
const performDelete = async () => {
  if (!bookToDelete.value) return

  isDeleting.value = true
  try {
    await bookStore.removeBook(bookToDelete.value._id)
    // Optionally refresh list if your store doesn't auto-update
    // await bookStore.fetchBooks()
  } catch (err) {
    console.error('Failed to delete book:', err)
  } finally {
    isDeleting.value = false
    closeModal()
  }
}

// Close modal and reset
const closeModal = () => {
  bookToDelete.value = null
}

// Update book status
const updateStatus = async (book: IBook, newStatus: 'to-read' | 'read') => {
  try {
    await bookStore.updateBookStatus(book._id, newStatus)
  } catch (err) {
    console.error('Failed to update book status:', err)
  }
}

onMounted(async () => {
  await bookStore.fetchBooks()
})
</script>

<template>
  <div class="booklet-library-page">
    <!-- Page Introduction -->
    <section class="library-introduction">
      <div class="booklet-container">
        <div class="intro-content">
          <h1 class="intro-heading">Your little collection.</h1>
          <p class="intro-description">
            Every book has its place. Here's everything you've collected so far.
          </p>
          
          <!-- Collection Summary -->
          <div class="collection-summary" v-if="bookStore.books.length > 0">
            <span class="summary-item">
              <strong>{{ bookStore.books.length }}</strong> {{ bookStore.books.length === 1 ? 'book' : 'books' }}
            </span>
            <span class="summary-divider">·</span>
            <span class="summary-item">
              <strong>{{ bookStore.books.filter(b => b.readingStatus === 'read').length }}</strong> read
            </span>
            <span class="summary-divider">·</span>
            <span class="summary-item">
              <strong>{{ bookStore.books.filter(b => b.readingStatus === 'to-read').length }}</strong> waiting
            </span>
          </div>

          <router-link to="/books/add" class="add-book-link">
            <i class="bi bi-plus-circle"></i>
            <span>Add another book</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <section class="booklet-library-content">
      <div class="booklet-container">
        <!-- Search and Navigation -->
        <div class="library-controls" v-if="bookStore.books.length > 0">
          <!-- Search Bar -->
          <div class="search-bar">
            <i class="bi bi-search search-icon"></i>
            <input
              v-model="searchQuery"
              type="text"
              class="search-input"
              placeholder="Search by title, author, or ISBN..."
            />
            <button
              v-if="searchQuery"
              @click="searchQuery = ''"
              class="search-clear"
              aria-label="Clear search"
            >
              <i class="bi bi-x-lg"></i>
            </button>
          </div>

          <!-- Collection Navigation -->
          <nav class="collection-nav">
            <button 
              @click="filterStatus = 'all'"
              class="nav-tab"
              :class="{ active: filterStatus === 'all' }"
            >
              All Books
            </button>
            <button 
              @click="filterStatus = 'to-read'"
              class="nav-tab"
              :class="{ active: filterStatus === 'to-read' }"
            >
              To Read
            </button>
            <button 
              @click="filterStatus = 'read'"
              class="nav-tab"
              :class="{ active: filterStatus === 'read' }"
            >
              Already Read
            </button>
          </nav>
        </div>

        <!-- Loading -->
        <div v-if="bookStore.loading" class="empty-state">
          <div class="spinner-border" style="color: var(--booklet-navy);" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="mt-3 booklet-body">Loading your library...</p>
        </div>

        <!-- Empty State -->
        <div v-else-if="bookStore.books.length === 0" class="empty-collection">
          <h2 class="empty-heading">No books on this shelf just yet.</h2>
          <p class="empty-text">
            Your next favourite might be one scan away.
          </p>
          <router-link to="/books/add" class="add-book-link primary">
            <i class="bi bi-plus-circle"></i>
            <span>Add your first book</span>
          </router-link>
        </div>

        <!-- Empty Filter/Search State -->
        <div v-else-if="filteredBooks.length === 0" class="empty-collection">
          <h2 class="empty-heading">Nothing here yet.</h2>
          <p class="empty-text" v-if="searchQuery">
            No books match "{{ searchQuery }}".
          </p>
          <p class="empty-text" v-else>
            Try a different section of your collection.
          </p>
          <button 
            v-if="searchQuery"
            @click="searchQuery = ''" 
            class="add-book-link"
          >
            <i class="bi bi-x-circle"></i>
            <span>Clear search</span>
          </button>
          <button 
            v-else
            @click="filterStatus = 'all'" 
            class="add-book-link"
          >
            <i class="bi bi-grid"></i>
            <span>Show all books</span>
          </button>
        </div>

        <!-- Books Grid -->
        <div v-else class="books-grid">
          <article v-for="book in filteredBooks" :key="book._id" class="book-item">
            <div class="book-cover">
              <BookCover
                :isbn="book.isbn"
                :initial-url="book.coverUrl"
                :alt="book.title"
                width="100%"
                height="100%"
              />
            </div>

            <div class="book-details">
              <h3 class="book-title">{{ book.title }}</h3>
              <p class="book-author">{{ book.author || 'Unknown Author' }}</p>
            </div>

            <div class="book-actions">
              <div class="status-select-wrapper">
                <select
                  :value="book.readingStatus || 'to-read'"
                  @change="updateStatus(book, ($event.target as HTMLSelectElement).value as 'to-read' | 'read')"
                  class="book-status-select"
                  :class="book.readingStatus"
                >
                  <option value="to-read">To Read</option>
                  <option value="read">Read</option>
                </select>
                <i class="bi bi-chevron-down status-chevron"></i>
              </div>

              <button 
                @click="confirmDelete(book)" 
                class="book-remove-btn"
                title="Remove from collection"
              >
                <i class="bi bi-x-lg"></i>
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Delete Confirmation Modal -->
    <div
      class="modal fade"
      :class="{ show: bookToDelete }"
      :style="{ display: bookToDelete ? 'block' : 'none' }"
      tabindex="-1"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header border-0">
            <h5 class="modal-title text-danger">
              <i class="bi bi-exclamation-triangle me-2"></i>Confirm Deletion
            </h5>
            <button
              type="button"
              class="btn-close"
              @click="closeModal"
              :disabled="isDeleting"
            ></button>
          </div>
          <div class="modal-body">
            <p>Are you sure you want to remove this book from your library?</p>
            <div class="d-flex align-items-center gap-3 p-3 bg-light rounded">
              <BookCover
                v-if="bookToDelete"
                :isbn="bookToDelete.isbn"
                :initial-url="bookToDelete.coverUrl"
                :alt="bookToDelete.title"
                width="60px"
                height="90px"
                eager
                class="rounded shadow-sm"
              />
              <div>
                <strong>{{ bookToDelete?.title }}</strong
                ><br />
                <span class="text-muted small">{{ bookToDelete?.author || 'Unknown Author' }}</span>
              </div>
            </div>
          </div>
          <div class="modal-footer border-0">
            <button
              type="button"
              class="btn btn-outline-secondary"
              @click="closeModal"
              :disabled="isDeleting"
            >
              Cancel
            </button>
            <button
              type="button"
              class="btn btn-danger"
              @click="performDelete"
              :disabled="isDeleting"
            >
              <span v-if="isDeleting" class="spinner-border spinner-border-sm me-2"></span>
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Backdrop -->
    <div v-if="bookToDelete" class="modal-backdrop fade show" @click="closeModal"></div>

    <!-- Feedback Section -->
    <section class="library-feedback-section" v-if="bookStore.books.length > 0">
      <div class="booklet-container">
        <FeedbackForm />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ==========================================
   BOOKLET LIBRARY - EDITORIAL BOOKSHELF
   ========================================== */

.booklet-library-page {
  min-height: 100vh;
  background: var(--booklet-bg-ivory);
}

/* ==========================================
   LIBRARY INTRODUCTION
   ========================================== */

.library-introduction {
  padding: 4rem 0 3rem;
  background: var(--booklet-surface-white);
  border-bottom: 1px solid var(--booklet-border);
}

.intro-content {
  max-width: 760px;
}

.intro-heading {
  font-family: var(--booklet-font-serif);
  font-size: 2.5rem;
  font-weight: 500;
  line-height: 1.2;
  color: var(--booklet-text-dark);
  margin-bottom: 0.75rem;
  letter-spacing: -0.015em;
}

.intro-description {
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
  margin-bottom: 1.5rem;
}

/* Collection Summary - Inline Typography */
.collection-summary {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9375rem;
  color: var(--booklet-text-muted);
  margin-bottom: 2rem;
  padding: 1rem 0;
  border-top: 1px solid var(--booklet-border);
  border-bottom: 1px solid var(--booklet-border);
}

.summary-item strong {
  color: var(--booklet-text-dark);
  font-weight: 600;
}

.summary-divider {
  color: var(--booklet-border-dark);
}

/* Add Book Link */
.add-book-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  background: transparent;
  color: var(--booklet-green);
  border: 1px solid var(--booklet-green);
  border-radius: 4px;
  font-size: 0.9375rem;
  font-weight: 500;
  font-family: var(--booklet-font-sans);
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;
}

.add-book-link:hover {
  background: var(--booklet-green);
  color: white;
  transform: translateY(-1px);
}

.add-book-link.primary {
  background: var(--booklet-green);
  color: white;
}

.add-book-link.primary:hover {
  background: var(--booklet-forest);
  border-color: var(--booklet-forest);
}

/* ==========================================
   MAIN CONTENT
   ========================================== */

.booklet-library-content {
  background: var(--booklet-bg-ivory);
  padding: 3rem 0 5rem;
}

/* Library Controls */
.library-controls {
  margin-bottom: 3rem;
}

/* Search Bar */
.search-bar {
  position: relative;
  margin-bottom: 2rem;
  max-width: 600px;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--booklet-text-muted);
  font-size: 1rem;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.875rem 3rem 0.875rem 3rem;
  border: 2px solid var(--booklet-border);
  border-radius: 8px;
  background: var(--booklet-surface-white);
  color: var(--booklet-text-dark);
  font-size: 0.9375rem;
  font-family: var(--booklet-font-sans);
  transition: all 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: var(--booklet-green);
  box-shadow: 0 0 0 3px rgba(92, 116, 87, 0.1);
}

.search-input::placeholder {
  color: var(--booklet-text-light);
}

.search-clear {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--booklet-text-muted);
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s ease;
  font-size: 0.75rem;
}

.search-clear:hover {
  background: var(--booklet-bg-page);
  color: var(--booklet-text-dark);
}

/* Collection Navigation Tabs */
.collection-nav {
  display: flex;
  gap: 0;
  border-bottom: 1px solid var(--booklet-border);
}

.nav-tab {
  padding: 0.875rem 1.75rem;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--booklet-text-muted);
  font-size: 0.9375rem;
  font-weight: 500;
  font-family: var(--booklet-font-sans);
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  margin-bottom: -1px;
}

.nav-tab:hover {
  color: var(--booklet-text-dark);
}

.nav-tab.active {
  color: var(--booklet-green);
  border-bottom-color: var(--booklet-green);
}

/* Loading State */
.empty-state {
  text-align: center;
  padding: 5rem 2rem;
  color: var(--booklet-text-muted);
}

/* Empty Collection */
.empty-collection {
  text-align: center;
  padding: 6rem 2rem;
  max-width: 540px;
  margin: 0 auto;
}

.empty-heading {
  font-family: var(--booklet-font-serif);
  font-size: 1.75rem;
  font-weight: 500;
  color: var(--booklet-text-dark);
  margin-bottom: 0.75rem;
  line-height: 1.3;
}

.empty-text {
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--booklet-text-body);
  margin-bottom: 2rem;
}

/* ==========================================
   BOOKS GRID - EDITORIAL BOOKSHELF
   ========================================== */

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 2rem 1.5rem;
}

.book-item {
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease;
}

.book-item:hover {
  transform: translateY(-4px);
}

/* Book Cover - The Star */
.book-cover {
  width: 100%;
  aspect-ratio: 2/3;
  margin-bottom: 1rem;
  border-radius: 2px;
  overflow: hidden;
  box-shadow: 
    0 2px 8px rgba(42, 45, 46, 0.12),
    0 0 0 1px rgba(42, 45, 46, 0.06);
  transition: box-shadow 0.2s ease;
}

.book-item:hover .book-cover {
  box-shadow: 
    0 4px 16px rgba(42, 45, 46, 0.16),
    0 0 0 1px rgba(42, 45, 46, 0.08);
}

/* Book Details */
.book-details {
  margin-bottom: 0.75rem;
}

.book-title {
  font-family: var(--booklet-font-serif);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--booklet-text-dark);
  margin-bottom: 0.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.book-author {
  font-size: 0.875rem;
  line-height: 1.4;
  color: var(--booklet-text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Book Actions */
.book-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
}

/* Status Select Wrapper - Makes dropdown more obvious */
.status-select-wrapper {
  position: relative;
  flex: 1;
}

.book-status-select {
  width: 100%;
  padding: 0.5rem 2rem 0.5rem 0.75rem; /* Extra padding for chevron */
  border: 1px solid var(--booklet-border);
  border-radius: 4px;
  background: var(--booklet-surface-white);
  color: var(--booklet-text-body);
  font-size: 0.8125rem;
  font-family: var(--booklet-font-sans);
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  appearance: none; /* Remove default dropdown arrow */
  -webkit-appearance: none;
  -moz-appearance: none;
}

.book-status-select:hover {
  border-color: var(--booklet-border-dark);
  background: var(--booklet-bg-page);
}

.book-status-select:focus {
  outline: none;
  border-color: var(--booklet-green);
  box-shadow: 0 0 0 2px rgba(92, 116, 87, 0.1);
  background: var(--booklet-surface-white);
}

/* Status Colors */
.book-status-select.to-read {
  color: var(--booklet-text-body);
}

.book-status-select.read {
  color: var(--booklet-green);
  font-weight: 600;
}

/* Chevron Icon */
.status-chevron {
  position: absolute;
  right: 0.625rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.75rem;
  color: var(--booklet-text-muted);
  pointer-events: none; /* Allows clicks to pass through to select */
  transition: all 0.2s ease;
}

.status-select-wrapper:hover .status-chevron {
  color: var(--booklet-text-body);
}

/* Rotate chevron when select is focused/active */
.book-status-select:focus ~ .status-chevron {
  transform: translateY(-50%) rotate(180deg);
  color: var(--booklet-green);
}

.book-remove-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--booklet-border);
  border-radius: 4px;
  background: var(--booklet-surface-white);
  color: var(--booklet-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
  font-size: 0.75rem;
}

.book-remove-btn:hover {
  background: var(--booklet-text-muted);
  border-color: var(--booklet-text-muted);
  color: white;
}

/* Modal */
.modal {
  z-index: 1055;
}

.modal-backdrop {
  z-index: 1050;
}

/* Modal Dark Mode Support */
[data-theme="dark"] .modal-content {
  background-color: var(--booklet-surface-white);
  color: var(--booklet-text-dark);
}

[data-theme="dark"] .modal-header {
  border-bottom-color: var(--booklet-border);
}

[data-theme="dark"] .modal-footer {
  border-top-color: var(--booklet-border);
}

[data-theme="dark"] .modal-body .bg-light {
  background-color: var(--booklet-bg-page) !important;
}

/* ==========================================
   FEEDBACK SECTION
   ========================================== */

.library-feedback-section {
  background: var(--booklet-bg-ivory);
  padding: 5rem 0;
  border-top: 1px solid var(--booklet-border);
}

/* ==========================================
   RESPONSIVE DESIGN
   ========================================== */

@media (max-width: 768px) {
  .library-introduction {
    padding: 3rem 0 2.5rem;
  }

  .intro-heading {
    font-size: 2rem;
  }

  .collection-summary {
    flex-wrap: wrap;
  }

  .search-bar {
    max-width: 100%;
  }

  .search-input {
    font-size: 1rem;
  }

  .collection-nav {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    border-bottom: 1px solid var(--booklet-border);
  }

  .nav-tab {
    padding: 0.75rem 1rem;
    text-align: center;
    font-size: 0.875rem;
  }

  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 1.5rem 1rem;
  }

  .booklet-library-content {
    padding: 2.5rem 0 4rem;
  }
}

@media (max-width: 480px) {
  .library-introduction {
    padding: 2.5rem 0 2rem;
  }

  .intro-heading {
    font-size: 1.75rem;
  }

  .intro-description {
    font-size: 1rem;
  }

  .collection-summary {
    font-size: 0.875rem;
  }

  .books-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem 1rem;
  }

  .book-title {
    font-size: 0.9375rem;
  }

  .book-author {
    font-size: 0.8125rem;
  }

  .empty-heading {
    font-size: 1.5rem;
  }

  .empty-text {
    font-size: 1rem;
  }
}
</style>

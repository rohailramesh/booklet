<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useBookStore } from '@/stores/book'
import type { IBook } from '@/stores/types'
import BookCover from '@/components/BookCover.vue'

const bookStore = useBookStore()

// Filter state
const filterStatus = ref<'all' | 'to-read' | 'read'>('all')

// Filtered books based on selected status
const filteredBooks = computed(() => {
  if (filterStatus.value === 'all') {
    return bookStore.books
  }
  return bookStore.books.filter((book) => book.readingStatus === filterStatus.value)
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
    <!-- Hero Section -->
    <section class="booklet-library-hero">
      <div class="booklet-container">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="booklet-heading-xl">Your Personal Library</h1>
            <p class="booklet-body-lg">Every book you've discovered, beautifully organized in one place</p>
          </div>
          <router-link to="/books/add" class="booklet-btn booklet-btn-primary booklet-btn-lg">
            <i class="bi bi-plus-circle me-2"></i>Add New Book
          </router-link>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="booklet-library-stats" v-if="bookStore.books.length > 0">
      <div class="booklet-container">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="bi bi-book"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ bookStore.books.length }}</div>
              <div class="stat-label">Total Books</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon to-read">
              <i class="bi bi-bookmark"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ bookStore.books.filter(b => b.readingStatus === 'to-read').length }}</div>
              <div class="stat-label">To Read</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon read">
              <i class="bi bi-check-circle"></i>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ bookStore.books.filter(b => b.readingStatus === 'read').length }}</div>
              <div class="stat-label">Already Read</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <section class="booklet-library-content">
      <div class="booklet-container">
        <!-- Filter Controls -->
        <div class="filter-controls" v-if="bookStore.books.length > 0">
          <div class="filter-buttons">
            <button 
              @click="filterStatus = 'all'"
              class="filter-btn"
              :class="{ active: filterStatus === 'all' }"
            >
              All Books
            </button>
            <button 
              @click="filterStatus = 'to-read'"
              class="filter-btn"
              :class="{ active: filterStatus === 'to-read' }"
            >
              <i class="bi bi-bookmark me-1"></i>To Read
            </button>
            <button 
              @click="filterStatus = 'read'"
              class="filter-btn"
              :class="{ active: filterStatus === 'read' }"
            >
              <i class="bi bi-check-circle me-1"></i>Already Read
            </button>
          </div>
        </div>

        <!-- Loading -->
        <div v-if="bookStore.loading" class="empty-state">
          <div class="spinner-border" style="color: var(--booklet-navy);" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="mt-3 booklet-body">Loading your library...</p>
        </div>

        <!-- Empty State -->
        <div v-else-if="bookStore.books.length === 0" class="empty-state">
          <div class="empty-icon">
            <i class="bi bi-book"></i>
          </div>
          <h3 class="booklet-heading-md mb-3">Your Library Awaits</h3>
          <p class="booklet-body mb-4">
            Every great collection starts with a single book. Add your first title to begin building your personal library.
          </p>
          <router-link to="/books/add" class="booklet-btn booklet-btn-primary booklet-btn-lg">
            <i class="bi bi-plus-circle me-2"></i>Add Your First Book
          </router-link>
        </div>

        <!-- Empty Filter State -->
        <div v-else-if="filteredBooks.length === 0" class="empty-state">
          <div class="empty-icon small">
            <i class="bi bi-funnel"></i>
          </div>
          <h3 class="booklet-heading-md mb-3">No Books Found</h3>
          <p class="booklet-body mb-4">
            No books match your current filter selection.
          </p>
          <button @click="filterStatus = 'all'" class="booklet-btn booklet-btn-secondary">
            Show All Books
          </button>
        </div>

        <!-- Books Grid -->
        <div v-else class="books-grid">
          <div v-for="book in filteredBooks" :key="book._id" class="book-card-wrapper">
            <div class="book-card">
              <div class="book-cover-container">
                <BookCover
                  :isbn="book.isbn"
                  :initial-url="book.coverUrl"
                  :alt="book.title"
                  width="100%"
                  height="100%"
                />
                <div class="book-status-badge">
                  <span v-if="book.readingStatus === 'to-read'" class="status-badge to-read">
                    <i class="bi bi-bookmark me-1"></i>To Read
                  </span>
                  <span v-else class="status-badge read">
                    <i class="bi bi-check-circle me-1"></i>Read
                  </span>
                </div>
              </div>

              <div class="book-info">
                <h3 class="book-title">{{ book.title }}</h3>
                <p class="book-author">{{ book.author || 'Unknown Author' }}</p>

                <!-- Actions -->
                <div class="book-actions">
                  <select
                    :value="book.readingStatus || 'to-read'"
                    @change="updateStatus(book, ($event.target as HTMLSelectElement).value as 'to-read' | 'read')"
                    class="book-status-select"
                  >
                    <option value="to-read">To Read</option>
                    <option value="read">Already Read</option>
                  </select>

                  <button 
                    @click="confirmDelete(book)" 
                    class="book-remove-btn"
                    title="Remove book"
                  >
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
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
  </div>
</template>

<style scoped>
/* BOOKLET Library Page */
.booklet-library-page {
  min-height: 100vh;
  background-color: var(--booklet-bg-outer);
}

/* Hero Section */
.booklet-library-hero {
  background: linear-gradient(135deg, var(--booklet-slate-bg) 0%, var(--booklet-bg-page) 100%);
  padding: 4rem 0 3rem;
  border-bottom: 1px solid var(--booklet-border);
}

.hero-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.hero-text h1 {
  margin-bottom: 0.75rem;
}

/* Statistics Section */
.booklet-library-stats {
  background-color: var(--booklet-surface-white);
  padding: 3rem 0;
  border-bottom: 1px solid var(--booklet-border);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.75rem;
  background-color: var(--booklet-bg-page);
  border-radius: var(--booklet-radius);
  border: 1px solid var(--booklet-border);
}

.stat-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--booklet-navy);
  color: white;
  border-radius: 50%;
  font-size: 1.75rem;
  flex-shrink: 0;
}

.stat-icon.to-read {
  background-color: var(--booklet-accent-blue);
}

.stat-icon.read {
  background-color: var(--booklet-accent-green);
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--booklet-text-dark);
  line-height: 1;
  margin-bottom: 0.375rem;
  font-family: var(--booklet-font-sans);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--booklet-text-muted);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Main Content */
.booklet-library-content {
  background-color: var(--booklet-bg-outer);
  padding: 3rem 0 5rem;
}

/* Filter Controls */
.filter-controls {
  margin-bottom: 2.5rem;
}

.filter-buttons {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.625rem 1.5rem;
  border-radius: 100px;
  border: 1px solid var(--booklet-border);
  background-color: var(--booklet-surface-white);
  color: var(--booklet-text-body);
  font-weight: 500;
  font-size: 0.9375rem;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: var(--booklet-font-sans);
  display: flex;
  align-items: center;
}

.filter-btn:hover {
  border-color: var(--booklet-navy);
  color: var(--booklet-navy);
  background-color: var(--booklet-surface-white);
}

.filter-btn.active {
  background-color: var(--booklet-navy);
  color: white;
  border-color: var(--booklet-navy);
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 5rem 2rem;
}

.empty-icon {
  width: 120px;
  height: 120px;
  margin: 0 auto 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--booklet-slate-bg);
  border-radius: 50%;
  color: var(--booklet-slate);
}

.empty-icon i {
  font-size: 3.5rem;
}

.empty-icon.small {
  width: 100px;
  height: 100px;
}

.empty-icon.small i {
  font-size: 2.75rem;
}

/* Books Grid */
.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 2rem;
}

.book-card {
  background-color: var(--booklet-surface-white);
  border-radius: var(--booklet-radius);
  overflow: hidden;
  border: 1px solid var(--booklet-border);
  transition: all 0.2s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: var(--booklet-shadow);
}

.book-card:hover {
  box-shadow: var(--booklet-shadow-md);
  transform: translateY(-4px);
}

.book-cover-container {
  position: relative;
  width: 100%;
  aspect-ratio: 2/3;
  background-color: var(--booklet-bg-page);
  overflow: hidden;
}

.book-status-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 1;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.875rem;
  border-radius: 100px;
  font-size: 0.8125rem;
  font-weight: 600;
  font-family: var(--booklet-font-sans);
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.status-badge.to-read {
  background-color: rgba(66, 153, 225, 0.95);
  color: white;
}

.status-badge.read {
  background-color: rgba(72, 187, 120, 0.95);
  color: white;
}

.book-info {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.book-title {
  font-family: var(--booklet-font-serif);
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--booklet-text-dark);
  line-height: 1.4;
  margin-bottom: 0.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.book-author {
  font-size: 0.9375rem;
  color: var(--booklet-text-muted);
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.book-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
}

.book-status-select {
  flex: 1;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius-sm);
  background-color: var(--booklet-surface-white);
  color: var(--booklet-text-body);
  font-size: 0.875rem;
  font-family: var(--booklet-font-sans);
  cursor: pointer;
  transition: all 0.2s ease;
}

.book-status-select:hover {
  border-color: var(--booklet-border-dark);
}

.book-status-select:focus {
  outline: none;
  border-color: var(--booklet-navy);
  box-shadow: 0 0 0 3px rgba(30, 58, 95, 0.1);
}

.book-remove-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--booklet-border);
  border-radius: var(--booklet-radius-sm);
  background-color: var(--booklet-surface-white);
  color: var(--booklet-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.book-remove-btn:hover {
  background-color: var(--booklet-accent-red);
  border-color: var(--booklet-accent-red);
  color: white;
}

/* Modal */
.modal {
  z-index: 1055;
}

.modal-backdrop {
  z-index: 1050;
}

/* Responsive */
@media (max-width: 768px) {
  .booklet-library-hero {
    padding: 3rem 0 2rem;
  }

  .hero-content {
    flex-direction: column;
    align-items: flex-start;
  }

  .booklet-library-stats {
    padding: 2rem 0;
  }

  .stats-grid {
    gap: 1rem;
  }

  .stat-card {
    padding: 1.25rem;
  }

  .stat-icon {
    width: 52px;
    height: 52px;
    font-size: 1.5rem;
  }

  .stat-value {
    font-size: 1.75rem;
  }

  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 1.25rem;
  }

  .booklet-library-content {
    padding: 2rem 0 3rem;
  }
}

@media (max-width: 480px) {
  .books-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .book-title {
    font-size: 1rem;
  }

  .book-info {
    padding: 1rem;
  }
}
</style>

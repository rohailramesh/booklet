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
  <div class="min-vh-100 booklet-bg-cream py-5">
    <div class="container">
      <!-- Header -->
      <div class="mb-5">
        <h1 class="booklet-font-serif mb-2" style="font-size: 2.5rem; color: var(--booklet-ink);">My little library</h1>
        <p style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">All your stories, gathered in one place</p>
      </div>

      <!-- Filter and Add Button -->
      <div class="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div class="d-flex gap-2">
          <button 
            @click="filterStatus = 'all'"
            class="btn"
            :class="filterStatus === 'all' ? 'booklet-btn booklet-btn-primary' : 'btn-outline-secondary'"
            style="font-family: var(--booklet-font-sans);"
          >
            All Books
          </button>
          <button 
            @click="filterStatus = 'to-read'"
            class="btn"
            :class="filterStatus === 'to-read' ? 'booklet-btn' : 'btn-outline-secondary'"
            :style="filterStatus === 'to-read' ? 'background-color: var(--booklet-ocean); color: white;' : ''"
          >
            📚 To Read
          </button>
          <button 
            @click="filterStatus = 'read'"
            class="btn"
            :class="filterStatus === 'read' ? 'booklet-btn' : 'btn-outline-secondary'"
            :style="filterStatus === 'read' ? 'background-color: var(--booklet-sage); color: white;' : ''"
          >
            ✓ Read
          </button>
        </div>
        <router-link to="/books/add" class="booklet-btn booklet-btn-primary">
          <i class="bi bi-plus-circle me-2"></i>Add Book
        </router-link>
      </div>

      <!-- Loading -->
      <div v-if="bookStore.loading" class="text-center py-5">
        <div class="spinner-border" style="color: var(--booklet-ocean);" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">Loading your library...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="bookStore.books.length === 0" class="text-center py-5">
        <div class="booklet-card" style="max-width: 500px; margin: 0 auto;">
          <i class="bi bi-book" style="font-size: 5rem; color: var(--booklet-ocean); opacity: 0.3;"></i>
          <h3 class="booklet-font-serif mt-4 mb-3" style="color: var(--booklet-ink);">Your bookshelf is waiting</h3>
          <p class="mb-4" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">
            Every little library starts somewhere. Add your first book to begin your collection.
          </p>
          <router-link to="/books/add" class="booklet-btn booklet-btn-primary">
            <i class="bi bi-upc-scan me-2"></i>Add Your First Book
          </router-link>
        </div>
      </div>

      <!-- Empty Filter State -->
      <div v-else-if="filteredBooks.length === 0" class="text-center py-5">
        <div class="booklet-card" style="max-width: 500px; margin: 0 auto;">
          <i class="bi bi-funnel" style="font-size: 4rem; color: var(--booklet-ink-light); opacity: 0.5;"></i>
          <h3 class="booklet-font-serif mt-4 mb-3" style="color: var(--booklet-ink);">No books found</h3>
          <p class="mb-4" style="color: var(--booklet-ink-light); font-family: var(--booklet-font-sans);">
            No books match your current filter
          </p>
          <button @click="filterStatus = 'all'" class="booklet-btn booklet-btn-primary">
            Show All Books
          </button>
        </div>
      </div>

      <!-- Books Grid -->
      <div v-else class="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
        <div v-for="book in filteredBooks" :key="book._id" class="col">
          <div class="booklet-card h-100 p-0 overflow-hidden" style="transition: all 0.2s ease;">
            <BookCover
              :isbn="book.isbn"
              :initial-url="book.coverUrl"
              :alt="book.title"
              width="100%"
              height="300px"
            />

            <div class="p-3 d-flex flex-column">
              <h5 class="booklet-font-serif mb-2" style="color: var(--booklet-ink); font-size: 1.1rem;">{{ book.title }}</h5>
              <p class="mb-3 flex-grow-1" style="color: var(--booklet-ink-light); font-size: 0.9rem; font-family: var(--booklet-font-sans);">
                {{ book.author || 'Unknown Author' }}
              </p>

              <!-- Reading Status Dropdown -->
              <div class="mb-2">
                <select
                  :value="book.readingStatus || 'to-read'"
                  @change="updateStatus(book, ($event.target as HTMLSelectElement).value as 'to-read' | 'read')"
                  class="form-select form-select-sm"
                  style="font-family: var(--booklet-font-sans); border-color: var(--booklet-border);"
                >
                  <option value="to-read">📚 To Read</option>
                  <option value="read">✓ Read</option>
                </select>
              </div>

              <button 
                @click="confirmDelete(book)" 
                class="btn btn-sm w-100"
                style="color: var(--booklet-rose); border: 1px solid var(--booklet-rose); background: transparent; font-family: var(--booklet-font-sans);"
              >
                <i class="bi bi-trash me-1"></i>Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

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
.hover-shadow {
  transition: all 0.3s ease;
}
.hover-shadow:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12) !important;
}

/* Ensure modal is on top */
.modal {
  z-index: 1055;
}
.modal-backdrop {
  z-index: 1050;
}
</style>

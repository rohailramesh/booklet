import { defineStore } from 'pinia'
import { useApiPrivate } from '@/composables/useApi'
import type { IBook, IBookState } from './types'
import { getBookError, getUserFriendlyError } from '@/utils/errorMessages'

export const useBookStore = defineStore('book', {
  state: (): IBookState => ({
    books: [],
    loading: false,
    error: null
  }),

  getters: {
    allBooks: (state) => state.books,
    bookCount: (state) => state.books.length
  },

  actions: {
    async fetchBooks() {
      this.loading = true
      this.error = null

      try {
        const { data } = await useApiPrivate().get('/api/books')
        this.books = data
      } catch (err: any) {
        this.error = getBookError(err)
      } finally {
        this.loading = false
      }
    },

    async addBook(payload: {
      isbn: string
      title: string
      author?: string
      coverUrl?: string
      readingStatus?: 'to-read' | 'read'
    }) {
      this.error = null

      try {
        const { data } = await useApiPrivate().post('/api/books', payload)
        this.books.unshift(data) // optimistic update
        return data
      } catch (err: any) {
        const friendlyError = getUserFriendlyError(err, 'Unable to add book to your library. Please try again.')
        this.error = friendlyError
        throw new Error(friendlyError)
      }
    },

    async updateBookStatus(bookId: string, readingStatus: 'to-read' | 'read') {
      this.error = null

      try {
        const { data } = await useApiPrivate().patch(`/api/books/${bookId}/status`, {
          readingStatus
        })
        // Update local state
        const index = this.books.findIndex((b) => b._id === bookId)
        if (index !== -1) {
          this.books[index] = data
        }
        return data
      } catch (err: any) {
        const friendlyError = getUserFriendlyError(err, 'Unable to update book status. Please try again.')
        this.error = friendlyError
        throw new Error(friendlyError)
      }
    },

    async removeBook(bookId: string) {
      this.error = null

      try {
        await useApiPrivate().delete(`/api/books/${bookId}`)
        this.books = this.books.filter((b) => b._id !== bookId)
      } catch (err: any) {
        const friendlyError = getUserFriendlyError(err, 'Unable to remove book. Please try again.')
        this.error = friendlyError
        throw new Error(friendlyError)
      }
    },

    clearBooks() {
      this.books = []
      this.error = null
    }
  }
})

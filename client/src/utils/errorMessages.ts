/**
 * Error Message Utility
 * Converts technical error messages into user-friendly messages
 */

interface ErrorResponse {
  response?: {
    status?: number
    data?: {
      message?: string
      error?: string
    }
  }
  message?: string
  status?: number
}

/**
 * Maps error codes/types to user-friendly messages
 */
const errorMessageMap: Record<string, string> = {
  // Authentication errors
  'Invalid credentials': 'The email or password you entered is incorrect. Please try again.',
  'User not found': 'No account found with this email address.',
  'Email already exists': 'An account with this email already exists. Please sign in instead.',
  'Username already exists': 'This username is already taken. Please choose another one.',
  'Invalid token': 'Error. Please sign in again.',
  'Token expired': 'Error. Please sign in again.',
  'No token provided': 'Please sign in to continue.',
  'Unauthorized': 'Error. Please sign in again.',
  
  // Book errors
  'Book not found': 'We couldn\'t find this book in our database.',
  'Book already exists': 'This book is already in your library!',
  'Duplicate book': 'This book is already in your library!',
  'Invalid ISBN': 'Please enter a valid ISBN-13 number.',
  
  // Network errors
  'Network Error': 'Unable to connect to the server. Please check your internet connection and try again.',
  'Network request failed': 'Unable to connect to the server. Please check your internet connection and try again.',
  'Failed to fetch': 'Unable to connect to the server. Please check your internet connection and try again.',
  
  // Server errors
  'Internal server error': 'Something went wrong on our end. Please try again later.',
  'Service unavailable': 'The service is temporarily unavailable. Please try again in a few moments.',
  'Too many requests': 'You\'ve made too many requests. Please wait a moment and try again.',
  
  // Validation errors
  'Validation error': 'Please check your information and try again.',
  'Invalid email': 'Please enter a valid email address.',
  'Password too short': 'Password must be at least 8 characters long.',
  'Passwords do not match': 'The passwords you entered don\'t match.',
  
  // Generic
  'Request failed': 'Something went wrong. Please try again.',
}

/**
 * Maps HTTP status codes to user-friendly messages
 */
const statusCodeMessages: Record<number, string> = {
  400: 'The information you provided is invalid. Please check and try again.',
  401: 'Error. Please sign in again.',
  403: 'You don\'t have permission to perform this action.',
  404: 'The requested resource was not found.',
  409: 'This item already exists.',
  429: 'You\'ve made too many requests. Please wait a moment and try again.',
  500: 'Something went wrong on our end. Please try again later.',
  502: 'The server is temporarily unavailable. Please try again in a few moments.',
  503: 'The service is temporarily unavailable. Please try again in a few moments.',
  504: 'The request took too long. Please try again.',
}

/**
 * Extracts a user-friendly error message from various error formats
 */
export function getUserFriendlyError(error: any, fallbackMessage = 'Something went wrong. Please try again.'): string {
  // Handle null/undefined
  if (!error) return fallbackMessage
  
  // If it's already a string, check if we have a better message
  if (typeof error === 'string') {
    return errorMessageMap[error] || error
  }
  
  const err = error as ErrorResponse
  
  // Check for HTTP status code first
  const statusCode = err.response?.status || err.status
  if (statusCode && statusCodeMessages[statusCode]) {
    // For 401 errors, we have a specific message
    if (statusCode === 401) {
      return 'Error. Please sign in again.'
    }
    return statusCodeMessages[statusCode]
  }
  
  // Check for server error message
  const serverMessage = err.response?.data?.message || err.response?.data?.error
  if (serverMessage) {
    // Check if we have a friendly version of this message
    const friendlyMessage = errorMessageMap[serverMessage]
    if (friendlyMessage) return friendlyMessage
    
    // Check if the message contains any known error patterns
    for (const [key, value] of Object.entries(errorMessageMap)) {
      if (serverMessage.toLowerCase().includes(key.toLowerCase())) {
        return value
      }
    }
    
    // Return the server message if it's reasonably user-friendly
    if (serverMessage.length < 100 && !serverMessage.includes('Error:') && !serverMessage.includes('Exception')) {
      return serverMessage
    }
  }
  
  // Check for client error message
  const clientMessage = err.message
  if (clientMessage) {
    // Check if we have a friendly version
    const friendlyMessage = errorMessageMap[clientMessage]
    if (friendlyMessage) return friendlyMessage
    
    // Check if the message contains any known error patterns
    for (const [key, value] of Object.entries(errorMessageMap)) {
      if (clientMessage.toLowerCase().includes(key.toLowerCase())) {
        return value
      }
    }
    
    // Handle "Request failed with status code XXX"
    if (clientMessage.includes('status code')) {
      const match = clientMessage.match(/status code (\d+)/)
      if (match) {
        const code = parseInt(match[1])
        if (statusCodeMessages[code]) {
          return statusCodeMessages[code]
        }
      }
      return 'Unable to complete your request. Please try again.'
    }
  }
  
  // Return fallback message
  return fallbackMessage
}

/**
 * Specific error handler for authentication errors
 */
export function getAuthError(error: any): string {
  return getUserFriendlyError(error, 'Unable to sign in. Please check your credentials and try again.')
}

/**
 * Specific error handler for book-related errors
 */
export function getBookError(error: any): string {
  return getUserFriendlyError(error, 'Unable to process your request. Please try again.')
}

/**
 * Specific error handler for network/connection errors
 */
export function getNetworkError(error: any): string {
  if (error?.message?.toLowerCase().includes('network') || 
      error?.message?.toLowerCase().includes('fetch')) {
    return 'Unable to connect to the server. Please check your internet connection and try again.'
  }
  return getUserFriendlyError(error, 'Connection error. Please check your internet and try again.')
}

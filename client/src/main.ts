import './assets/main.css'
import '@mdi/font/css/materialdesignicons.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  theme: { defaultTheme: 'dark' },
  components,
  directives
})

import App from './App.vue'
import router from './router'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Register service worker for image caching
import { registerServiceWorker } from './utils/serviceWorker'

const app = createApp(App)

app.use(createPinia())
app.use(vuetify)
app.use(router) // Router now handles auth restoration itself

app.mount('#app')

// Register service worker after app mounts
if (import.meta.env.PROD) {
  registerServiceWorker()
}

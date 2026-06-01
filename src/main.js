import { createApp } from 'vue'
import { registerSW } from 'virtual:pwa-register'
import App from './components/app/index.vue'
import router from './router'
import firebase from './firebase-stub.mjs'

// The original Firebase backend is gone; this local stub provides the same
// surface so the app runs with no server. Set before App's data() runs.
window.firebase = window.firebase || firebase

registerSW({ immediate: true })

createApp(App).use(router).mount('#app')

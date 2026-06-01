import Vue from 'vue'
import App from './components/app/index.vue'
// import './registerServiceWorker'
import router from './router'
import firebase from './firebase-stub.mjs'

// The original Firebase backend is gone; this local stub provides the same
// surface so the app runs with no server. Set before App's data() runs.
window.firebase = window.firebase || firebase

Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')

import Vue from 'vue'
import App from './components/app/index.vue'
// import './registerServiceWorker'
import router from './router'

Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')

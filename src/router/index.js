import { createRouter, createWebHashHistory } from 'vue-router';
import Home from '@/components/home/index.vue';
import MapsShow from '@/components/maps/show/index.vue';
import MapsEdit from '@/components/maps/edit/index.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/maps/:id',
    name: 'MapsShow',
    component: MapsShow
  },
  {
    path: '/maps/:id/edit',
    name: 'MapsEdit',
    component: MapsEdit
  }
];

// Hash history keeps GitHub Pages working without a server-side SPA fallback;
// BASE_URL tracks vite's `base` (/game/ in production, / in dev).
const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes
});

export default router;

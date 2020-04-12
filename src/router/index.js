import Vue from 'vue';
import VueRouter from 'vue-router';
import Home from '@/components/home/index.vue';
import MapsShow from '@/components/maps/show/index.vue';
import MapsEdit from '@/components/maps/edit/index.vue';

Vue.use(VueRouter);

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

const router = new VueRouter({
  routes
});

export default router;

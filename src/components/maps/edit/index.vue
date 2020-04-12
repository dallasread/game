<template>
  <div class="maps-edit">
    <Header :title="app.map.title" />
    <Map :app="app" :map="app.map" />
    <Toolbar />
  </div>
</template>

<script>
import Header from '@/components/header/index.vue';
import Map from '@/components/maps/map/index.vue';
import Toolbar from '@/components/maps/toolbar/index.vue';

export default {
  props: ['app'],
  components: {
    Header,
    Map,
    Toolbar
  }
};
</script>

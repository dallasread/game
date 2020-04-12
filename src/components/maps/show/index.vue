<template>
  <div class="maps-show">
    <Header :title="app.map.title" />
    <Map :app="app" :map="app.map" />
  </div>
</template>

<script>
import Header from '@/components/header/index.vue';
import Map from '@/components/maps/map/index.vue';

export default {
  props: ['app'],
  components: {
    Header,
    Map
  }
};
</script>

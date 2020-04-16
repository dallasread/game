<template>
  <div class="maps-show">
    <Header :title="app.map.title" />
    <Map :app="app" :map="app.map" />
  </div>
</template>

<script>
import sample from '@/components/maps/sample';
import Header from '@/components/header/index.vue';
import Map from '@/components/maps/map/index.vue';

export default {
  props: ['app'],
  components: {
    Header,
    Map
  },
  beforeMount() {
    var _ = this;
    _.app.setMap('readton', sample);
  }
};
</script>

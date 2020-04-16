<template>
  <div class="maps-edit">
    <Header :title="app.map.title" />
    <Map :app="app" :map="app.map" />
    <Toolbar />
  </div>
</template>

<script>
import sample from '@/components/maps/sample';
import Header from '@/components/header/index.vue';
import Map from '@/components/maps/map/index.vue';
import Toolbar from '@/components/maps/toolbar/index.vue';

export default {
  props: ['app'],
  components: {
    Header,
    Map,
    Toolbar
  },
  beforeMount() {
    var _ = this;
    _.app.setMap('readton', sample);
  }
};
</script>

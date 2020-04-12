<template>
  <div id="app">
    <Notifier :app="app" />
    <RouterView :app="app" />
  </div>
</template>

<style lang="sass">
@import './variables.scss';
@import './reset.scss';
@import './index.scss';
</style>

<script>
import sample from '@/components/maps/sample';
import Notifier from './notifier/index.vue';

var NOTIFIER;

export default {
  components: {
    Notifier
  },
  data() {
    window.app = this;
    this.app = this;

    return {
        map: sample,
        position: [0, 0],
        notifier: {}
    };
  },
  methods: {
    move(x, y) {
      var _ = this;
      _.position = [x, y];
    },
    notify(str) {
      var _ = this;

      if (!str) {
        _.notifier = {};
        clearTimeout(NOTIFIER);
        return;
      }

      _.notifier = {
        message: str
      };

      NOTIFIER = setTimeout(function() {
        _.notifier = {};
      }, 5000);
    }
  }
};
</script>

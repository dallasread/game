<template>
  <div class="map" @drop="drop" ondragover="event.preventDefault()">
    <Block v-for="(block, key) in map.blocks" :key="app.mapId + '-block-' + key" :app="app" :block="block" />
    <Controls :app="app" />
  </div>
</template>

 <style lang="sass">
 @import '../../app/variables.scss'
 @import './index.scss'
 </style>

<script>
import Vue from 'vue';
import Block from './block/index.vue';
import Controls from './controls/index.vue';

var BLOCK_SIZE = 70,
  KEYDOWN_LISTENER;

export default {
  components: {
    Block,
    Controls
  },
  props: ['app', 'map'],
  mounted() {
    var _ = this;

    KEYDOWN_LISTENER = KEYDOWN_LISTENER || document.addEventListener('keydown', function _addKeys(e) {
      var code = e.which || e.keyCode || 0;

      if (code === 38) {
        _.app.move(_.app.me.position.x, _.app.me.position.y + 1);
        _.app.notify();
      } else if (code === 39) {
        _.app.move(_.app.me.position.x + 1, _.app.me.position.y);
        _.app.notify();
      } else if (code === 40) {
        _.app.move(_.app.me.position.x, _.app.me.position.y - 1);
        _.app.notify();
      } else if (code === 37) {
        _.app.move(_.app.me.position.x - 1, _.app.me.position.y);
        _.app.notify();
      }
    });
  },
  methods: {
    drop(event) {
      event.preventDefault();

      var _ = this,
        block = window.dragBlock,
        topBarHeight = document.getElementsByClassName('header')[0].scrollHeight,
        toolBarWidth = document.getElementsByClassName('toolbar')[0].scrollWidth,
        x0 = (window.innerWidth / 2) - toolBarWidth,
        x = _.app.me.position.x + Math.floor((event.clientX + (BLOCK_SIZE / 2) - x0) / BLOCK_SIZE) - 1,
        y0 = (window.innerHeight / 2) - topBarHeight,
        y = _.app.me.position.y - Math.floor((event.clientY + (BLOCK_SIZE / 2) - y0) / BLOCK_SIZE) + 1,
        isNew = !block.position;

      block.position = { x: x, y: y };

      if (isNew) {
        Vue.set(_.app.map.blocks, Date.now(), block);
      }

      _.app.save();
    }
  }
};
</script>
